interface IAuthor {
  name: string;
  picture: string;
  isVerified: boolean;
}

export interface IPost {
  id: number;
  title: string;
  content: string;
  thumbnail: string | null;
  isFeatured: boolean;
  tags: string[];
  views: number;
  authorId: number;
  author?: IAuthor;
  createdAt: Date;
  updatedAt: Date;
}
