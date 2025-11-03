import { Injectable } from '@nestjs/common';
import { readFile, writeFile } from 'fs/promises';
@Injectable()
export class MessagesRepository {
  async findOne(id: string) {
    const contentRead = await readFile('messages.json', 'utf8');
    const message = JSON.parse(contentRead);
    return message[id];
  }

  async findAll() {
    const contentRead = await readFile('messages.json', 'utf8');
    const message = JSON.parse(contentRead);
    return message;
  }

  async create(message: string) {
    const contentRead = await readFile('messages.json', 'utf8');
    const messages = JSON.parse(contentRead);
      const id = new Date().getTime();
      messages[id]={id,message}
    await writeFile('messages.json', JSON.stringify(messages));
  }
}
