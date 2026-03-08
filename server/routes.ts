import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api, errorSchemas } from "@shared/routes";
import { z } from "zod";

const MOCK_TOPICS = [
  {
    day: 1,
    title: "ITリテラシーの基礎",
    description: "Webとアプリの仕組み、サーバー、クライアントなどの基本用語を理解する",
    content: "Webサイトがどのように表示されるか？\n・クライアント（ブラウザ）とサーバーの関係\n・IPアドレスとドメインの仕組み\n・HTTPリクエストとレスポンスの基本",
  },
  {
    day: 2,
    title: "AIツールの基礎知識",
    description: "ChatGPT、ClaudeなどのLLMの特徴と使い分けを学ぶ",
    content: "AIモデルの選び方\n・ChatGPT：汎用的なタスク\n・Claude：コーディングや文章作成\n・Perplexity：情報検索\nそれぞれの得意分野を理解して使い分けましょう。",
  },
  {
    day: 3,
    title: "プロンプトエンジニアリング入門",
    description: "AIから望む回答を引き出すための「指示の出し方」を学ぶ",
    content: "効果的なプロンプトの基本構造\n1. 役割の指定（You are a...）\n2. タスクの明確化\n3. 制約条件の追加\n4. 出力形式の指定\n実際にAIに指示を出して違いを確認してみましょう。",
  },
  {
    day: 4,
    title: "バイブコーディングとは何か？",
    description: "AIを使って直感的にコードを書く新しい開発手法を理解する",
    content: "バイブコーディングのコンセプト\n・コードを一行ずつ書くのではなく、AIに「やりたいこと」を伝えてコードを生成させる\n・CursorやReplitなどのAIエディタの活用\n・文系でも「要件定義」ができればアプリが作れる時代へ",
  },
  {
    day: 5,
    title: "開発環境のセットアップ",
    description: "AIエディタ（Replitなど）のアカウント作成と基本操作を学ぶ",
    content: "Replitの始め方\n1. アカウント作成\n2. 新しいプロジェクトの立ち上げ\n3. エディタ画面の見方\n4. AI機能（Replit AI）の呼び出し方",
  }
];

// 初期データを投入する関数
async function seedDatabase() {
  try {
    const existingTopics = await storage.getTopics();
    if (existingTopics.length === 0) {
      console.log("Seeding database with initial topics...");
      // 1ヶ月分のダミーデータを作成（ここでは5日分だけ詳細を用意し、残りは自動生成）
      for (let i = 1; i <= 30; i++) {
        const mockData = MOCK_TOPICS.find(t => t.day === i) || {
          day: i,
          title: `Day ${i}の学習トピック`,
          description: `Day ${i}の学習内容の概要です。IT用語やAIツールの実践的な使い方を学びます。`,
          content: `ここはDay ${i}の学習コンテンツです。\n\n・重要なポイント1\n・重要なポイント2\n・実践タスク`,
        };
        await storage.createTopic({
          day: mockData.day,
          title: mockData.title,
          description: mockData.description,
          content: mockData.content,
        });
      }
      console.log("Database seeding completed.");
    }
  } catch (error) {
    console.error("Failed to seed database:", error);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // アプリ起動時に初期データを投入
  seedDatabase();

  app.get(api.topics.list.path, async (req, res) => {
    try {
      const topics = await storage.getTopics();
      res.json(topics);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch topics" });
    }
  });

  app.get(api.topics.get.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID format" });
      }
      const topic = await storage.getTopic(id);
      if (!topic) {
        return res.status(404).json({ message: "Topic not found" });
      }
      res.json(topic);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch topic" });
    }
  });

  app.patch(api.topics.toggleProgress.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID format" });
      }
      
      const input = api.topics.toggleProgress.input.parse(req.body);
      const topic = await storage.getTopic(id);
      
      if (!topic) {
        return res.status(404).json({ message: "Topic not found" });
      }
      
      const updated = await storage.updateTopicProgress(id, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Failed to update progress" });
    }
  });

  return httpServer;
}
