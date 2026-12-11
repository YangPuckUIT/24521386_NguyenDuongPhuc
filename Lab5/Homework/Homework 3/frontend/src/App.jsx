import { AuthProvider, useAuth } from "./context/AuthContext";

import { ChatProvider } from "./context/ChatContext";

import LoginPage from "./components/LoginPage";
import ChatWorkspace from "./components/ChatWorkspace";

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <main className="loading-screen">
        <p role="status">Loading workspace...</p>
      </main>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <ChatProvider key={user.uid}>
      <ChatWorkspace />
    </ChatProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
