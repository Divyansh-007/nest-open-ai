import { IsNotEmpty, IsString } from 'class-validator';

export class ChatCompletionInputDto {
  @IsString()
  @IsNotEmpty()
  message: string;
}

export class ChatCompletionOutputDto {
  @IsString()
  @IsNotEmpty()
  aiMessage: string;

  static getInstance(aiMessage: string) {
    const result = new ChatCompletionOutputDto();
    result.aiMessage = aiMessage;
    return result;
  }
}
