import { Route, Switch } from "wouter-preact";
import { Home } from "./routes/home";
import { Login } from "./routes/login";
import { NotFound } from "./routes/not-found";

export function App() {
  return (
    <>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/login" component={Login} />
        <Route component={NotFound} />
      </Switch>
    </>
  )
}
