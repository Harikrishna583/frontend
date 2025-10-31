import React from "react";
import CoachLayout from "../../masterLayout/CoachLayout";
import Breadcrumb from "../../components/Breadcrumb";
import ChatMessageLayer from "../../components/coachComponents/CoachChatLayer";


const ChatMessagePage = () => {
  return (
    <>
      {/* MasterLayout */}
      <CoachLayout>

        {/* Breadcrumb */}
        <Breadcrumb title="Chat Message" />

        {/* ChatMessageLayer */}
        <ChatMessageLayer />


      </CoachLayout>
    </>
  );
};

export default ChatMessagePage;
