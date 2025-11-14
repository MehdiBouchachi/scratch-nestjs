import { Controller, Get } from "@nestjs/common";

@Controller("app")
export class AppController {
  @Get()
  getRootRoute() {
    return "Hello there!";
  }

  @Get("bye")
  getByeRoute() {
    return "Good bye :(";
  }
}
