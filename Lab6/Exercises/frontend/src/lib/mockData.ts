import type { Post, StoryProps } from "../types/post";

export const stories: StoryProps[] = [
  { id: "1", username: "Community", imageUrl: "" },
  { id: "2", username: "Minh Anh", imageUrl: "" },
  { id: "3", username: "Thanh Long", imageUrl: "" },
  { id: "4", username: "Ngoc Linh", imageUrl: "" },
  { id: "5", username: "Quang Huy", imageUrl: "" },
];

export const initialPosts: Post[] = [
  {
    _id: "demo-01",
    authorUid: "demo-user-01",
    username: "Community",
    caption:
      "Welcome to the evidence feed. Please share relevant information and verify sources before publishing.",
    mediaUrl: "",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "demo-02",
    authorUid: "demo-user-02",
    username: "Minh Anh",
    caption:
      "This is a demonstration post for testing community interactions and evidence submission.",
    mediaUrl: "",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
];
