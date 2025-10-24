import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { isAgeVerified } from "@/lib/storage-utils";
import AgeVerification from "@/pages/age-verification";
import NicknameSetup from "@/pages/nickname-setup";
import Home from "@/pages/home";
import CreateRoom from "@/pages/create-room";
import JoinRoom from "@/pages/join-room";
import ChatRoom from "@/pages/chat-room";
import Profile from "@/pages/profile";
import Settings from "@/pages/settings";
import NotFound from "@/pages/not-found";

function ProtectedRoute({ component: Component }: { component: () => JSX.Element }) {
  if (!isAgeVerified()) {
    return <Redirect to="/" />;
  }
  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={AgeVerification} />
      <Route path="/setup">
        {() => <ProtectedRoute component={NicknameSetup} />}
      </Route>
      <Route path="/home">
        {() => <ProtectedRoute component={Home} />}
      </Route>
      <Route path="/create-room">
        {() => <ProtectedRoute component={CreateRoom} />}
      </Route>
      <Route path="/join-room">
        {() => <ProtectedRoute component={JoinRoom} />}
      </Route>
      <Route path="/room/:roomId">
        {() => <ProtectedRoute component={ChatRoom} />}
      </Route>
      <Route path="/profile">
        {() => <ProtectedRoute component={Profile} />}
      </Route>
      <Route path="/settings">
        {() => <ProtectedRoute component={Settings} />}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <Router />
    </QueryClientProvider>
  );
}

export default App;
