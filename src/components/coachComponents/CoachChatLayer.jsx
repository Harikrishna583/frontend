import React from "react";
// import "./ChatPage.css"; // Optional – you can style as needed

const ChatPage = () => {
  return (
    <div className="chat-wrapper" style={styles.chatWrapper}>
      {/* Sidebar */}
      <div className="chat-sidebar card" style={styles.sidebar}>
        {/* Top profile */}
        <div className="chat-sidebar-single top-profile" style={styles.topProfile}>
          <div className="img">
            <img
              src="assets/images/chat/1.png"
              alt="profile"
              style={styles.profileImg}
            />
          </div>
          <div className="info" style={styles.profileInfo}>
            <h6 className="text-md mb-0">John Doe</h6>
            <p className="mb-0 text-success">Online</p>
          </div>
        </div>

        {/* Search bar */}
        <div className="search" style={styles.search}>
          <input
            type="text"
            placeholder="Search users..."
            style={styles.searchInput}
          />
        </div>

        {/* User list */}
        <div className="chat-all-list" style={styles.userList}>
          <div className="chat-sidebar-single active" style={styles.userItem}>
            <div className="img">
              <img
                src="assets/images/chat/2.png"
                alt="User"
                style={styles.userImg}
              />
            </div>
            <div className="info">
              <h6 className="text-sm mb-1">Jane Smith</h6>
              <p className="mb-0 text-xs text-muted">Hey! How’s your day?</p>
            </div>
            <div className="action text-end">
              <p className="mb-0 text-muted text-xs lh-1">12:30 PM</p>
              <span style={styles.unreadBadge}>2</span>
            </div>
          </div>

          <div className="chat-sidebar-single" style={styles.userItem}>
            <div className="img">
              <img
                src="assets/images/chat/3.png"
                alt="User"
                style={styles.userImg}
              />
            </div>
            <div className="info">
              <h6 className="text-sm mb-1">Mark Johnson</h6>
              <p className="mb-0 text-xs text-muted">Let’s meet tomorrow.</p>
            </div>
            <div className="action text-end">
              <p className="mb-0 text-muted text-xs lh-1">11:15 AM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chat-main card" style={styles.chatMain}>
        {/* Chat header */}
        <div className="chat-sidebar-single active" style={styles.chatHeader}>
          <div className="img">
            <img
              src="assets/images/chat/2.png"
              alt="Receiver"
              style={styles.headerImg}
            />
          </div>
          <div className="info" style={styles.headerInfo}>
            <h6 className="text-md mb-0">Jane Smith</h6>
            <p className="mb-0 text-success">Online</p>
          </div>
          <div className="action d-inline-flex align-items-center gap-3">
            <button style={styles.iconBtn}>📞</button>
            <button style={styles.iconBtn}>🎥</button>
          </div>
        </div>

        {/* Message list */}
        <div className="chat-message-list" style={styles.messageList}>
          <div className="chat-message sent" style={styles.sentMsg}>
            <p style={styles.messageText}>Hello Jane!</p>
            <span style={styles.messageTime}>12:31 PM</span>
          </div>
          <div className="chat-message received" style={styles.receivedMsg}>
            <p style={styles.messageText}>Hi John! How are you?</p>
            <span style={styles.messageTime}>12:32 PM</span>
          </div>
          <div className="chat-message sent" style={styles.sentMsg}>
            <p style={styles.messageText}>I’m doing great. Let’s catch up soon.</p>
            <span style={styles.messageTime}>12:35 PM</span>
          </div>
        </div>

        {/* Message input */}
        <form className="chat-input-area" style={styles.inputArea}>
          <input
            type="text"
            placeholder="Type your message..."
            style={styles.inputBox}
          />
          <button type="submit" style={styles.sendBtn}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatPage;

const styles = {
  chatWrapper: {
    display: "flex",
    gap: "20px",
    height: "90vh",
    padding: "20px",
    background: "#f5f7fa",
  },
  sidebar: {
    width: "300px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
  },
  topProfile: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "15px",
    borderBottom: "1px solid #eee",
  },
  profileImg: { width: "50px", borderRadius: "50%" },
  profileInfo: {},
  search: { padding: "10px 15px" },
  searchInput: {
    width: "100%",
    padding: "8px 12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  userList: { overflowY: "auto", flexGrow: 1 },
  userItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 15px",
    borderBottom: "1px solid #f0f0f0",
    cursor: "pointer",
  },
  userImg: { width: "40px", borderRadius: "50%" },
  unreadBadge: {
    display: "inline-block",
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    background: "#f39c12",
    color: "#fff",
    textAlign: "center",
    fontSize: "12px",
    lineHeight: "18px",
  },
  chatMain: {
    flexGrow: 1,
    background: "#fff",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  chatHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "15px",
    borderBottom: "1px solid #eee",
  },
  headerImg: { width: "45px", borderRadius: "50%" },
  headerInfo: { flexGrow: 1, marginLeft: "10px" },
  iconBtn: {
    background: "none",
    border: "none",
    fontSize: "20px",
    cursor: "pointer",
  },
  messageList: {
    flexGrow: 1,
    padding: "20px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  sentMsg: {
    alignSelf: "flex-end",
    background: "#DCF8C6",
    padding: "10px 15px",
    borderRadius: "12px",
    maxWidth: "60%",
  },
  receivedMsg: {
    alignSelf: "flex-start",
    background: "#f1f0f0",
    padding: "10px 15px",
    borderRadius: "12px",
    maxWidth: "60%",
  },
  messageText: { margin: 0 },
  messageTime: { fontSize: "12px", color: "#999", marginTop: "4px" },
  inputArea: {
    display: "flex",
    padding: "10px 15px",
    borderTop: "1px solid #eee",
  },
  inputBox: {
    flexGrow: 1,
    borderRadius: "8px",
    border: "1px solid #ccc",
    padding: "8px 12px",
    marginRight: "10px",
  },
  sendBtn: {
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "8px 16px",
    cursor: "pointer",
  },
};
