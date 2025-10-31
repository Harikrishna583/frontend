import { Icon } from '@iconify/react/dist/iconify.js';
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';
import { debounce } from 'lodash';

// Socket instance (created once and reused)
let socketInstance = null;


   const REACT_APP_API_URL = process.env.REACT_APP_API_URL;

const getSocket = (token) => {
  if (!socketInstance) {
    socketInstance = io(`${REACT_APP_API_URL}`, {
      auth: { token },
      autoConnect: false,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      transports: ['websocket'],
    });
    console.log('[Frontend] Created new socket instance');
  }
  return socketInstance;
};

const ChatMessageLayer = () => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [receiver, setReceiver] = useState(null);
  const [message, setMessage] = useState('');
  const [file, setFile] = useState(null);
  const [messages, setMessages] = useState([]);
  const [typingStatus, setTypingStatus] = useState({});
  const [onlineUsers, setOnlineUsers] = useState(new Set());
  const [unreadCounts, setUnreadCounts] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [online, setOnline] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true); // For mobile toggle
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const typingTimeoutRef = useRef({});
  const socketConnectedRef = useRef(false);
  const chatContainerRef = useRef(null); // Ref for chat container
  const isNearBottomRef = useRef(true); // Track if user is near bottom
  const lastScrollTopRef = useRef(0); // Track last scroll position
  const isUserScrollingRef = useRef(false); // Track if user is actively scrolling
  const navigate = useNavigate();

  // Initialize user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');

    if (storedUser && storedToken) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser({ ...parsedUser, token: storedToken });
      } catch (err) {
        console.error('[Frontend] Failed to parse user data:', err);
        handleLogout();
      }
    } else {
      navigate('/login');
    }
  }, [navigate]);



  // Fetch users when user is set
    useEffect(() => {
      if (!user?.token) return;
  
      const fetchUsers = async () => {
        setIsLoading(true);
        setError(null);
        try {
          const response = await axios.get(`${REACT_APP_API_URL}/users`, {
            headers: {
              Authorization: `Bearer ${user.token.trim()}`,
              'Content-Type': 'application/json',
            },
          });

          console.log("response.data.filter((u) => u.Cust_ID !== user.Cust_ID)",response.data);
          setUsers(response.data.filter((u) => u.Cust_ID !== user.Cust_ID));
          console.log("===========users==============",users);
        } catch (err) {
          console.error('[Frontend] Failed to fetch users:', err);
          setError('Failed to load users');
          if (err.response?.status === 401) {
            handleLogout();
          }
        } finally {
          setIsLoading(false);
        }
      };
  
      fetchUsers();
    }, [user]);
  


  // Fetch users when user is set
  useEffect(() => {
    if (!user?.token) return;
  //   console.log("user.user_id",user.user_id);


    const fetchUsers = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await axios.get(`${REACT_APP_API_URL}/chatMessagesUsersList`, {
          params: { senderId: user.user_id },
          headers: {
            Authorization: `Bearer ${user.token.trim()}`,
            'Content-Type': 'application/json',
          },
        });
          // console.log("response.data.filter((u) => u.Cust_ID !== user.Cust_ID)====2",response.data.filter((u) => u.Cust_ID !== user.Cust_ID));
          console.log("response.data.filter((u) => u.Cust_ID !== user.Cust_ID)",response.data);


        setUsers(response.data.filter((u) => u.Cust_ID !== user.Cust_ID));
          console.log("===========users-----2==============",users);


      } catch (err) {
        console.error('[Frontend] Failed to fetch users:', err);
        setError('Failed to load users');
        if (err.response?.status === 401) {
          handleLogout();
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, [user]);


  
  // Fix inconsistent messages on login
  useEffect(() => {
    if (!user?.token) return;


    const fixMessages = async () => {
      try {
        const response = await axios.get(`${REACT_APP_API_URL}/api/fixMessages`, {
          params: { senderId: user.user_id },
          headers: {
            Authorization: `Bearer ${user.token.trim()}`,
            'Content-Type': 'application/json',
          },
        });
        console.log(`[Frontend] Fixed ${response.data.fixed} messages`);
      } catch (err) {
        console.error('[Frontend] Failed to fix messages:', err.message);
      }
    };

    fixMessages();
  }, [user]);

  // Fetch all messages for notification count
  useEffect(() => {
    if (!user?.token) return;

    const allMessagesNotificationCount = async () => {
      try {
        const response = await axios.get(`${REACT_APP_API_URL}/all_messages_notification_count`, {
          params: { senderId: user.user_id },
          headers: {
            Authorization: `Bearer ${user.token.trim()}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.data || !Array.isArray(response.data.messages)) {
          console.error('[Frontend] Invalid response structure:', JSON.stringify(response.data));
          throw new Error('Response data.messages is not an array');
        }

        const formattedMessages = response.data.messages.map((msg) => ({
          ...msg,
          isSent: msg.sender_id === Number(user.user_id),
          timestamp: new Date(msg.timestamp),
          delivered_at: msg.delivered_at ? new Date(msg.delivered_at) : null,
          read_at: msg.read_at ? new Date(msg.read_at) : null,
          is_delivered: msg.is_delivered || false,
          is_read: msg.is_read || false,
        }));

        setMessages((prev) => {
          const prevIds = new Set(prev.map((m) => m.id));
          const newMessages = formattedMessages.filter((m) => !prevIds.has(m.id));
          if (newMessages.length === 0 && prev.length === formattedMessages.length) {
            return prev; // Avoid unnecessary updates
          }
          return formattedMessages;
        });
        setUnreadCounts(response.data.unreadCounts || {});

        const undeliveredMessageIds = formattedMessages
          .filter((msg) => !msg.isSent && !msg.is_delivered && msg.receiver_id === user.user_id)
          .map((msg) => msg.id);
        if (undeliveredMessageIds.length > 0) {
          const socket = getSocket(user.token);
          socket.emit('markAsDelivered', undeliveredMessageIds);
        }

        const unreadMessageIds = formattedMessages
          .filter(
            (msg) =>
              !msg.isSent &&
              !msg.is_read &&
              msg.is_delivered &&
              msg.receiver_id === user.user_id &&
              msg.sender_id === receiver?.user_id
          )
          .map((msg) => msg.id);
        if (unreadMessageIds.length > 0) {
          const socket = getSocket(user.token);
          socket.emit('markAsRead', unreadMessageIds);
        }
      } catch (err) {
        console.error(`[Frontend] Failed to fetch messages: ${err.message}`);
        if (err.response?.status === 401) {
          handleLogout();
        }
      }
    };

    allMessagesNotificationCount();
    const intervalId = setInterval(allMessagesNotificationCount, 99000);
    return () => clearInterval(intervalId);
  }, [user, receiver]);

  // Setup socket connection and events
  useEffect(() => {
    if (!user?.token) return;

    const socket = getSocket(user.token);

    if (!socketConnectedRef.current) {
      socket.connect();
      socketConnectedRef.current = true;
    }

    const handleNewMessage = (message) => {
      setMessages((prev) => {
        if (!prev.some((m) => m.id === message.id)) {
          const newMessage = {
            ...message,
            isSent: message.sender_id === user.user_id,
            timestamp: new Date(message.timestamp),
            delivered_at: message.delivered_at ? new Date(message.delivered_at) : null,
            read_at: message.read_at ? new Date(message.read_at) : null,
            status: message.status || 'sent',
            is_delivered: message.is_delivered || false,
            is_read: message.is_read || false,
          };
          if (!newMessage.isSent && !newMessage.is_delivered && message.receiver_id === user.user_id) {
            socket.emit('markAsDelivered', [message.id]);
          }
          if (
            !newMessage.isSent &&
            !newMessage.is_read &&
            newMessage.is_delivered &&
            message.sender_id === receiver?.user_id
          ) {
            socket.emit('markAsRead', [message.id]);
          }
          // Only set isNearBottom to true if the message is from the current receiver
          if (message.sender_id === receiver?.user_id || message.sender_id === user.user_id) {
            isNearBottomRef.current = true;
          }
          return [...prev, newMessage];
        }
        return prev;
      });

      if (!message.is_read && message.receiver_id === user.user_id) {
        setUnreadCounts((prev) => ({
          ...prev,
          [message.sender_id]: {
            username: message.sender_name,
            count: (prev[message.sender_id]?.count || 0) + 1,
          },
        }));
      }
    };

    const handleTyping = (data) => {
      const { senderId, isTyping } = data;
      const typingUser = users.find((u) => u.user_id === senderId);
      if (!typingUser) return;

      if (isTyping) {
        setTypingStatus((prev) => ({
          ...prev,
          [senderId]: `${typingUser.first_name} is typing...`,
        }));
        if (typingTimeoutRef.current[senderId]) {
          clearTimeout(typingTimeoutRef.current[senderId]);
        }
        typingTimeoutRef.current[senderId] = setTimeout(() => {
          setTypingStatus((prev) => {
            const newStatus = { ...prev };
            delete newStatus[senderId];
            return newStatus;
          });
        }, 3000);
      } else {
        setTypingStatus((prev) => {
          const newStatus = { ...prev };
          delete newStatus[senderId];
          return newStatus;
        });
        if (typingTimeoutRef.current[senderId]) {
          clearTimeout(typingTimeoutRef.current[senderId]);
        }
      }
    };

    const handleOnlineUsers = (users) => {
      const numericUsers = new Set(users.map((Cust_ID) => Number(Cust_ID)));
      setOnlineUsers(numericUsers);
      setOnline(numericUsers.has(Number(user.Cust_ID)));
    };

    const handleMessageDelivered = ({ id, timestamp }) => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === id
            ? {
                ...msg,
                is_delivered: true,
                delivered_at: new Date(timestamp),
                status: msg.is_read ? 'read' : 'delivered',
              }
            : msg
        )
      );
    };

    const handleMessageRead = ({ id, timestamp }) => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === id
            ? {
                ...msg,
                is_read: true,
                read_at: new Date(timestamp),
                status: 'read',
              }
            : msg
        )
      );
      setUnreadCounts((prev) => {
        const updated = { ...prev };
        const message = messages.find((m) => m.id === id);
        if (message && updated[message.sender_id]) {
          updated[message.sender_id].count = Math.max(0, updated[message.sender_id].count - 1);
          if (updated[message.sender_id].count === 0) {
            delete updated[message.sender_id];
          }
        }
        return updated;
      });
    };

    socket.on('connect', () => {
      console.log('[Frontend] Socket connected');
      setOnline(true);
      socket.emit('authenticate', user.token);
    });

    socket.on('disconnect', () => {
      console.log('[Frontend] Socket disconnected');
      setOnline(false);
    });

    socket.on('newMessage', handleNewMessage);
    socket.on('typing', handleTyping);
    socket.on('onlineUsers', handleOnlineUsers);
    socket.on('messageDelivered', handleMessageDelivered);
    socket.on('messageRead', handleMessageRead);
    socket.on('connect_error', (err) => {
      console.error(`[Frontend] Socket connection error: ${err.message}`);
      setOnline(false);
      socketConnectedRef.current = false;
      setTimeout(() => {
        if (!socketConnectedRef.current) {
          socket.connect();
          socketConnectedRef.current = true;
        }
      }, 1000);
    });

    return () => {
      socket.off('newMessage', handleNewMessage);
      socket.off('typing', handleTyping);
      socket.off('onlineUsers', handleOnlineUsers);
      socket.off('messageDelivered', handleMessageDelivered);
      socket.off('messageRead', handleMessageRead);
      socket.off('connect_error');
      socket.off('disconnect');
      socket.disconnect();
      socketConnectedRef.current = false;
      setOnline(false);
      Object.values(typingTimeoutRef.current).forEach(clearTimeout);
      typingTimeoutRef.current = {};
    };
  }, [user, receiver, users]);

  // Fetch messages for selected receiver
  useEffect(() => {
    // if (!receiver?.user_id || !user?.token) return;

    console.log("http://localhost:5000/messages========================Messages");

    const fetchMessages = async () => {
      try {
            console.log("senderId: user.user_id,", {params: {senderId: user.user_id,receiverId: receiver.user_id}})

        const response = await axios.get(`${REACT_APP_API_URL}/messages`, {
          params: {
            senderId: user.user_id,
            receiverId: receiver.user_id,
          },
          
          headers: {
            Authorization: `Bearer ${user.token.trim()}`,
            'Content-Type': 'application/json',
          },
        });

        const formattedMessages = response.data.map((msg) => ({
          ...msg,
          isSent: msg.sender_id === Number(user.user_id),
          timestamp: new Date(msg.timestamp),
          delivered_at: msg.delivered_at ? new Date(msg.delivered_at) : null,
          read_at: msg.read_at ? new Date(msg.read_at) : null,
          is_delivered: msg.is_delivered || false,
          is_read: msg.is_read || false,
        }));

        setMessages((prev) => {
          const prevIds = new Set(prev.map((m) => m.id));
          const newMessages = formattedMessages.filter((m) => !prevIds.has(m.id));
          // Force scroll to bottom on initial load or significant message update
          if (newMessages.length > 0 || prev.length !== formattedMessages.length) {
            isNearBottomRef.current = true; // Ensure auto-scroll on first load
          }
          return formattedMessages;
        });

        const undeliveredMessageIds = formattedMessages
          .filter((msg) => !msg.isSent && !msg.is_delivered && msg.receiver_id === user.user_id)
          .map((msg) => msg.id);
        if (undeliveredMessageIds.length > 0) {
          const socket = getSocket(user.token);
          socket.emit('markAsDelivered', undeliveredMessageIds);
        }

        const unreadMessageIds = formattedMessages
          .filter((msg) => !msg.isSent && !msg.is_read && msg.is_delivered && msg.receiver_id === user.user_id)
          .map((msg) => msg.id);
        if (unreadMessageIds.length > 0) {
          const socket = getSocket(user.token);
          socket.emit('markAsRead', unreadMessageIds);
        }
      } catch (err) {
        console.error(`[Frontend] Failed to fetch messages: ${err.message}`);
        if (err.response?.status === 401) {
          handleLogout();
        }
      }
    };

    fetchMessages();
    const intervalId = setInterval(fetchMessages, 15000); // Increased interval
    return () => clearInterval(intervalId);
  }, [receiver, user]);

  // Scroll handling
  useEffect(() => {
    const chatContainer = chatContainerRef.current;
    if (!chatContainer) return;

    const checkIfNearBottom = () => {
      const scrollPosition = chatContainer.scrollTop + chatContainer.clientHeight;
      const bottomPosition = chatContainer.scrollHeight;
      isNearBottomRef.current = scrollPosition >= bottomPosition - 100;
    };

    const handleScroll = debounce(() => {
      const currentScrollTop = chatContainer.scrollTop;
      isUserScrollingRef.current = currentScrollTop < lastScrollTopRef.current;
      lastScrollTopRef.current = currentScrollTop;
      checkIfNearBottom();
    }, 100);

    chatContainer.addEventListener('scroll', handleScroll);
    checkIfNearBottom();

    return () => {
      chatContainer.removeEventListener('scroll', handleScroll);
      handleScroll.cancel(); // Cancel any pending debounced calls
    };
  }, []);

  // Auto-scroll to bottom with improved logic
  useEffect(() => {
    const chatContainer = chatContainerRef.current;
    if (!chatContainer || !messagesEndRef.current) return;

    const maintainScrollPosition = () => {
      const currentScrollHeight = chatContainer.scrollHeight;
      const previousScrollHeight = lastScrollTopRef.current + chatContainer.clientHeight;

      if (isUserScrollingRef.current) {
        chatContainer.scrollTop += currentScrollHeight - previousScrollHeight;
      }
    };

    if (isNearBottomRef.current || !isUserScrollingRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    } else {
      maintainScrollPosition();
    }

    lastScrollTopRef.current = chatContainer.scrollTop;
  }, [messages]);

  const handleLogout = async () => {
    try {
      await axios.post(`${REACT_APP_API_URL}/api/logout`, {}, {
        headers: { Authorization: `Bearer ${user.token}` },
        withCredentials: true,
      });
    } catch (err) {
      console.error(`[Frontend] Logout failed: ${err.message}`);
    }

    const socket = getSocket(user?.token);
    socket.disconnect();
    socketInstance = null;
    socketConnectedRef.current = false;
    setOnline(false);

    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const handleFileUpload = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await axios.post(`${REACT_APP_API_URL}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user.token}`,
        },
      });
      setFile(response.data);
    } catch (err) {
      console.error(`[Frontend] File upload failed: ${err.message}`);
      setError('Failed to upload file');
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if ((!message.trim() && !file) || !receiver) return;

    const tempId = Date.now().toString();
    const newMessage = {
      id: tempId,
      sender_id: user.user_id,
      receiver_id: receiver.user_id,
      message,
      file_path: file?.path,
      file_type: file?.mimetype.split('/')[0] === 'image' ? 'image' : 'file',
      timestamp: new Date(),
      isSent: true,
      sender_name: user.first_name,
      is_delivered: false,
      is_read: false,
      status: 'sent',
    };

    setMessages((prev) => [...prev, newMessage]);
    setMessage('');
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    isNearBottomRef.current = true;

    try {
      const messageData = {
        receiverId: receiver.Cust_ID,
        message,
        file: file
          ? {
              path: file.path,
              type: file.mimetype.split('/')[0] === 'image' ? 'image' : 'file',
            }
          : null,
      };

      const response = await axios.post(`${REACT_APP_API_URL}/send_messages`, messageData, {
        headers: {
          Authorization: `Bearer ${user.token.trim()}`,
          'Content-Type': 'application/json',
        },
      });

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === tempId
            ? {
                ...response.data,
                isSent: true,
                timestamp: new Date(response.data.timestamp),
                delivered_at: response.data.delivered_at ? new Date(response.data.delivered_at) : null,
                read_at: response.data.read_at ? new Date(response.data.read_at) : null,
                is_delivered: response.data.is_delivered || false,
                is_read: response.data.read_at || false,
              }
            : msg
        )
      );

      const socket = getSocket(user.token);
      socket.emit('typing', {
        senderId: user.user_id,
        receiverId: receiver.user_id,
        isTyping: false,
      });
    } catch (err) {
      console.error(`[Frontend] Failed to send message: ${err.message}`);
      setError('Failed to send message');
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
    }
  };

  const handleTypingEvent = () => {
    if (!receiver || !user) return;

    const socket = getSocket(user.token);
    socket.emit('typing', {
      senderId: user.user_id,
      receiverId: receiver.user_id,
      isTyping: true,
    });

    if (typingTimeoutRef.current[user.user_id]) {
      clearTimeout(typingTimeoutRef.current[user.user_id]);
    }

    typingTimeoutRef.current[user.user_id] = setTimeout(() => {
      socket.emit('typing', {
        senderId: user.user_id,
        receiverId: receiver.user_id,
        isTyping: false,
      });
    }, 3000);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chat-wrapper">
      {/* Sidebar */}
      <div className={`chat-sidebar card ${showSidebar ? 'active' : ''}`}>
        <div className="chat-sidebar-single top-profile">
          <div className="img">
            <img
              src={user?.avatar || 'assets/images/chat/1.png'}
              alt="profile"
              onError={(e) => (e.target.src = 'assets/images/chat/1.png')}
            />
          </div>
          <div className="info">
            <h6 className="text-md mb-0">{user?.first_name || 'User'}</h6>
            <p className="mb-0">{online ? 'Online' : 'Offline'}</p>
          </div>
          <div className="action">
            <div className="btn-group">
              <button
                type="button"
                className="text-secondary-light text-xl"
                data-bs-toggle="dropdown"
                data-bs-display="static"
                aria-expanded="false"
              >
                <Icon icon="bi:three-dots" />
              </button>
              <ul className="dropdown-menu dropdown-menu-lg-end border">
                <li>
                  <Link
                    to="/chat-profile"
                    className="dropdown-item rounded text-secondary-light bg-hover-neutral-200 text-hover-neutral-900 d-flex align-items-center gap-2"
                  >
                    <Icon icon="fluent:person-32-regular" />
                    Profile
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="dropdown-item rounded text-secondary-light bg-hover-neutral-200 text-hover-neutral-900 d-flex align-items-center gap-2"
                  >
                    <Icon icon="majesticons:logout-line" />
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="chat-search">
          <span className="icon">
            <Icon icon="iconoir:search" />
          </span>
          <input
            type="text"
            placeholder="Search..."
            onChange={(e) => {
              // Implement search functionality if needed
            }}
          />
        </div>

        <div className="chat-all-list">
          {isLoading ? (
            <div className="text-center py-4">Loading users...</div>
          ) : error ? (
            <div className="text-center py-4 text-danger">{error}</div>
          ) : (
            users.map((u) => (
              <div
                key={u.user_id}
                className={`chat-sidebar-single ${receiver?.user_id === u.user_id ? 'active' : ''}`}
                onClick={() => {
                  console.log("u---------------");
                  console.log("u---------------",u);
                  // setReceiver(u);
                  setReceiver({
  ...u,
  user_id: u.Cust_ID // Ensure user_id is set if your code expects it
});
                  setShowSidebar(false); // Hide sidebar on mobile
                }}
              >
                <div className="img">
                  <img
                    src="assets/images/chat/2.png"
                    alt={u.name}
                    onError={(e) => (e.target.src = 'assets/images/chat/2.png')}
                  />
                </div>
                <div className="info">
                  <h6 className="text-sm mb-1">
                    {u.name}
                    {onlineUsers.has(Number(u.Cust_ID)) && <span className="online-dot"></span>}
                  </h6>
                  <p
                    className="mb-0 text-xs"
                    style={{
                      color: typingStatus[u.user_id] ? '#25d366' : '',
                      fontWeight: typingStatus[u.user_id] ? 'bolder' : 'normal',
                    }}
                  >
                    {typingStatus[u.user_id] || 'hey! there i\'m...'}
                  </p>
                </div>
                <div className="action text-end">
                  <p className="mb-0 text-neutral-400 text-xs lh-1">12:30 PM</p>
                  {unreadCounts[u.user_id]?.count > 0 && (
                    <span className="w-16-px h-16-px text-xs rounded-circle bg-warning-main text-white d-inline-flex align-items-center justify-content-center">
                      {unreadCounts[u.user_id].count}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chat-main card">
        {receiver ? (
          <>
            <div className="chat-sidebar-single active">
              <button
                className="back-btn text-xl text-primary-light"
                onClick={() => setShowSidebar(true)}
              >
                {/* <Icon icon="mdi:arrow-left" /> */}
              </button>
              <div className="img">
                <img
                  src="assets/images/chat/11.png"
                  alt={receiver.name}
                  style={{ borderRadius: "40px" }}

                  onError={(e) => (e.target.src = 'assets/images/chat/11.png')}
                />
              </div>
              <div className="info">
                <h6 className="text-md mb-0">{receiver.name}</h6>
                <p className="mb-0">
                  {onlineUsers.has(Number(receiver.Cust_ID)) ? 'Online' : 'Offline'}
                </p>
              </div>
              <div className="action d-inline-flex align-items-center gap-3">
                <button type="button" className="text-xl text-primary-light">
                  <Icon icon="mi:call" />
                </button>
                <button type="button" className="text-xl text-primary-light">
                  <Icon icon="fluent:video-32-regular" />
                </button>
                <div className="btn-group">
                  <button
                    type="button"
                    className="text-primary-light text-xl"
                    data-bs-toggle="dropdown"
                    data-bs-display="static"
                    aria-expanded="false"
                  >
                    <Icon icon="tabler:dots-vertical" />
                  </button>
                  <ul className="dropdown-menu dropdown-menu-lg-end border">
                    <li>
                      <button
                        className="dropdown-item rounded text-secondary-light bg-hover-neutral-200 text-hover-neutral-900 d-flex align-items-center gap-2"
                        type="button"
                      >
                        <Icon icon="mdi:clear-circle-outline" />
                        Clear All
                      </button>
                    </li>
                    <li>
                      <button
                        className="dropdown-item rounded text-secondary-light bg-hover-neutral-200 text-hover-neutral-900 d-flex align-items-center gap-2"
                        type="button"
                      >
                        <Icon icon="ic:baseline-block" />
                        Block
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="chat-message-list" ref={chatContainerRef} style={{ overflowY: 'auto', maxHeight: '320px' }}>
              {messages
                .filter(
                  (msg) =>
                    (Number(msg.sender_id) === Number(user.user_id) &&
                      Number(msg.receiver_id) === Number(receiver.user_id)) ||
                    (Number(msg.sender_id) === Number(receiver.user_id) &&
                      Number(msg.receiver_id) === Number(user.user_id))
                )
                .map((msg, index) => (
                  <div
                    className={`chat-single-message ${msg.isSent ? 'right' : 'left'}`}
                    key={`${msg.id}_${index}`}
                    style={{ width: 'auto' }}
                  >
                    {!msg.isSent && (
                      <img
                        src="assets/images/chat/11.png"
                        alt={receiver.first_name}
                        className="avatar-lg object-fit-cover rounded-circle"
                        onError={(e) => (e.target.src = 'assets/images/chat/11.png')}
                      />
                    )}
                    <div className="chat-message-content">
                      {msg.message && (
                        <p className="mb-3">
                          {msg.message}
                          <span className="chat-time mb-0 d-flex justify-content-end">
                            <span>{formatTime(msg.timestamp)}</span>
                            {msg.isSent && (
                              <span className="message-status">
                                {msg.is_read && msg.is_delivered ? (
                                  <>
                                    <Icon icon="bi:check2-all" className="text-blue-500" />
                                    <span className="status-text">Seen</span>
                                  </>
                                ) : msg.is_delivered ? (
                                  <>
                                    <Icon icon="bi:check2-all" className="text-gray-500" />
                                    <span className="status-text">Delivered</span>
                                  </>
                                ) : (
                                  <>
                                    <Icon icon="bi:check2" className="text-gray-500" />
                                    <span className="status-text">Sent</span>
                                  </>
                                )}
                              </span>
                            )}
                          </span>
                        </p>
                      )}
                      {msg.file_path && (
                        msg.file_type === 'image' ? (
                          <img
                            src={`${REACT_APP_API_URL}${msg.file_path}`}
                            alt="attachment"
                            className="message-attachment"
                            style={{ minHeight: '100px' }} // Placeholder height
                            onLoad={() => {
                              if (isNearBottomRef.current) {
                                messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
                              }
                            }}
                            onError={(e) => (e.target.style.display = 'none')}
                          />
                        ) : (
                          <a
                            href={`${REACT_APP_API_URL}${msg.file_path}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="file-download d-flex align-items-center gap-2"
                          >
                            <Icon icon="material-symbols:download" />
                            Download File
                          </a>
                        )
                      )}
                    </div>
                  </div>
                ))}
              <div ref={messagesEndRef} />
            </div>

            <form className="chat-message-box" onSubmit={sendMessage}>
              <input
                type="text"
                name="chatMessage"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  handleTypingEvent();
                }}
                placeholder="Write message"
              />
              <div className="chat-message-box-action">
                <button
                  type="button"
                  className="text-xl"
                  onClick={() => fileInputRef.current.click()}
                >
                  <Icon icon="mdi:paperclip" />
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  onChange={handleFileUpload}
                />
                <button
                  type="submit"
                  className="btn btn-sm btn-primary-600 radius-8 d-inline-flex align-items-center gap-1"
                >
                  Send
                  <Icon icon="f7:paperplane" />
                </button>
              </div>
              {file && (
                <div className="file-preview mt-2">
                  {file.mimetype.includes('image') ? (
                    <img src={`${REACT_APP_API_URL}${file.path}`} alt="preview" className="w-50" />
                  ) : (
                    <span>{file.originalname}</span>
                  )}
                  <button
                    type="button"
                    onClick={() => setFile(null)}
                    className="remove-file text-danger ms-2"
                  >
                    <Icon icon="mdi:close" />
                  </button>
                </div>
              )}
            </form>
          </>
        ) : (
          <div className="no-chat-selected">
            <div className="text-center py-5">
              <Icon icon="fluent:chat-48-regular" className="text-5xl text-neutral-300 mb-3" />
              <h5>Select a chat to start messaging</h5>
              <p className="text-neutral-400">Choose from your existing conversations</p>
            </div>
          </div>
        )}
      </div>
      <style jsx>{`
        .chat-single-message .chat-message-content {
          padding: 8px 8px 0px 8px;
        }
        .chat-single-message {
          width: auto !important;
        }
        .chat-message-list {
          overflow-y: auto;
        }
      `}</style>
    </div>
  );
};

export default ChatMessageLayer;