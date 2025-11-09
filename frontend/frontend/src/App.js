import React, { useState } from "react";
import EventList from "./components/EventList";
import EventRegistration from "./components/EventRegistration";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";

function App() {
  const [userToken, setUserToken] = useState(localStorage.getItem("token"));

  return (
    <div>
      <h1>🎉 Event Management Portal !!! </h1>
      {!userToken ? (
        <>
          <RegisterForm />
          <LoginForm setUserToken={setUserToken} />
        </>
      ) : (
        <>
          <p>✅ Logged in</p>
          <EventList />
          <EventRegistration />
        </>
      )}
    </div>
  );
}

export default App;
