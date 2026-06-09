import { Injectable } from '@nestjs/common';
import { ChatHistoryManager } from './entities/chat-history-manager';
import { ChatOpenAI } from '@langchain/openai';
import {
  ChatCompletionInputDto,
  ChatCompletionOutputDto,
} from './dto/chat-completion.dto';

const DEFAULT_TEMPERATURE = 1;
const DEFAULT_MODEL = 'gpt-3.5-turbo';

@Injectable()
export class ChatService {
  private readonly chatHistory: ChatHistoryManager;
  private readonly chat: ChatOpenAI;

  constructor() {
    this.chatHistory = new ChatHistoryManager();
    this.chat = new ChatOpenAI({
      model: DEFAULT_MODEL,
      temperature: DEFAULT_TEMPERATURE,
    });
  }

  async getAiModelAnswer(data: ChatCompletionInputDto) {
    this.chatHistory.addHumanMessage(data.message);

    const result = await this.chat.invoke(this.chatHistory.chatHistory);

    const aiMessage =
      typeof result.content === 'string'
        ? result.content
        : result.content.map((c) => ('text' in c ? c.text : '')).join('');

    this.chatHistory.addAiMessage(aiMessage);

    return ChatCompletionOutputDto.getInstance(aiMessage);
  }
}
