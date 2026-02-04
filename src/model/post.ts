import type {Post as IPost} from '@prisma/client';

export class Post implements Omit<IPost, "id"> {
    title: string
    content: string | null
    published: boolean
    authorId: number
    createdAt: Date
    updatedAt: Date 
    constructor(title: string, content: string | null, published: boolean, authorId: number, createdAt: Date, updatedAt: Date) {
        this.title = title; 
        this.content = content;
        this.published = published;
        this.authorId = authorId;   
        this.createdAt = createdAt;
        this.updatedAt = updatedAt; 
    }   
}