import { Controller, Post, Body, ValidationPipe } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatCompletionInputDto } from './dto/chat-completion.dto';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  startAnswerFromAi(
    @Body(new ValidationPipe({ transform: true })) data: ChatCompletionInputDto,
  ) {
    return this.chatService.getAiModelAnswer(data);
  }
}
