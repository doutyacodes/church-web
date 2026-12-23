// The wording and ids of both tests, taken from Qoupled. This file reaches the
// browser, so it must never say how an answer is scored. That lives in
// server/scoring.ts.

import type { TestName } from "./types";

export interface Question {
  id: number;
  text: string;
  options: { id: number; text: string }[];
}

export const PERSONALITY_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "When you are at a social event, do you:",
    options: [
      { id: 1, text: "Feel energized by interacting with many people." },
      { id: 2, text: "Feel drained after socializing for a long time." }
    ]
  },
  {
    id: 2,
    text: "How do you usually prefer to spend your free time?",
    options: [
      { id: 3, text: "Engaging in activities with friends and family." },
      { id: 4, text: "Spending time alone or with a close friend." }
    ]
  },
  {
    id: 3,
    text: "Do you typically think out loud or process your thoughts internally?",
    options: [
      { id: 5, text: "Think out loud and discuss ideas with others." },
      { id: 6, text: "Process thoughts internally before sharing." }
    ]
  },
  {
    id: 4,
    text: "When learning something new, do you prefer:",
    options: [
      { id: 7, text: "Focusing on the details and facts." },
      { id: 8, text: "Understanding the underlying concepts and theories." }
    ]
  },
  {
    id: 5,
    text: "In your day-to-day life, are you more likely to:",
    options: [
      { id: 9, text: "Focus on what is happening now and what is realistic." },
      { id: 10, text: "Think about future possibilities and what could be." }
    ]
  },
  {
    id: 6,
    text: "When approaching a problem, do you tend to:",
    options: [
      { id: 11, text: "Rely on past experiences and practical solutions." },
      { id: 12, text: "Look for new ideas and innovative solutions." }
    ]
  },
  {
    id: 7,
    text: "When making decisions, do you prioritize:",
    options: [
      { id: 13, text: "Logical analysis and objective criteria." },
      { id: 14, text: "Personal values and the impact on others." }
    ]
  },
  {
    id: 8,
    text: "Do you find it more important to be:",
    options: [
      { id: 15, text: "Firm and fair in your judgments." },
      { id: 16, text: "Compassionate and considerate of people’s feelings." }
    ]
  },
  {
    id: 9,
    text: "In conflicts, do you:",
    options: [
      { id: 17, text: "Focus on resolving the issue logically." },
      { id: 18, text: "Aim to maintain harmony and avoid hurting others." }
    ]
  },
  {
    id: 10,
    text: "When it comes to planning, do you prefer:",
    options: [
      { id: 19, text: "Having a clear plan and sticking to it." },
      { id: 20, text: "Being spontaneous and flexible with your plans." }
    ]
  },
  {
    id: 11,
    text: "How do you approach tasks and deadlines?",
    options: [
      { id: 21, text: "Prefer to complete tasks ahead of time." },
      { id: 22, text: "Feel comfortable working close to the deadline." }
    ]
  },
  {
    id: 12,
    text: "In your daily life, do you:",
    options: [
      { id: 23, text: "Like to have things decided and settled." },
      { id: 24, text: "Enjoy keeping options open and exploring new opportunities." }
    ]
  }
];

export const COMPATIBILITY_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "How important is loyalty in a relationship?",
    options: [
      { id: 1, text: "Extremely important, it’s the foundation of the relationship" },
      { id: 2, text: "Very important, but flexibility is also key" },
      { id: 3, text: "Somewhat important, but other aspects matter more" },
      { id: 4, text: "Not important, I value freedom and independence" }
    ]
  },
  {
    id: 2,
    text: "How important is honesty in a relationship?",
    options: [
      { id: 5, text: "Completely, I expect full transparency" },
      { id: 6, text: "Very important, but some things can be private" },
      { id: 7, text: "Moderately important, as long as trust isn’t broken" },
      { id: 8, text: "I’m comfortable with keeping some things private" }
    ]
  },
  {
    id: 3,
    text: "How do you view the importance of religion or spirituality in a relationship?",
    options: [
      { id: 9, text: "Very important, it’s central to my life" },
      { id: 10, text: "Important, but I can respect different beliefs" },
      { id: 11, text: "Somewhat important, but it’s not a priority" },
      { id: 12, text: "Not important, I’m not religious or spiritual" }
    ]
  },
  {
    id: 4,
    text: "How do you feel about sharing responsibilities equally in a relationship?",
    options: [
      { id: 13, text: "Extremely important, everything should be 50/50" },
      { id: 14, text: "Important, but I’m flexible depending on the situation" },
      { id: 15, text: "Somewhat important, I’m okay with traditional roles" },
      { id: 16, text: "Not important, One should take a leading role" }
    ]
  },
  {
    id: 5,
    text: "How do you prefer to handle your finances in a relationship?",
    options: [
      { id: 17, text: "We should fully combine our finances" },
      { id: 18, text: "Mostly combined, with some separate accounts" },
      { id: 19, text: "Partially combined, with personal finances separated" },
      { id: 20, text: "Completely separate finances" }
    ]
  },
  {
    id: 6,
    text: "How do you feel about having pets in your shared living space?",
    options: [
      { id: 21, text: "I love pets and want to have one or more" },
      { id: 22, text: "I like pets but don’t necessarily need one" },
      { id: 23, text: "I’m neutral about pets" },
      { id: 24, text: "I don’t like having pets" }
    ]
  },
  {
    id: 7,
    text: "How important is it for your partner to share your hobbies?",
    options: [
      { id: 25, text: "Very important, I want to share experiences together" },
      { id: 26, text: "Somewhat important, but having different hobbies is fine" },
      { id: 27, text: "Not very important, I value time for personal hobbies" },
      { id: 28, text: "Not important, I prefer doing my own thing" }
    ]
  },
  {
    id: 8,
    text: "How do you feel about engaging in physical activities with your partner?",
    options: [
      { id: 29, text: "Very important, I want us to stay active together" },
      { id: 30, text: "Somewhat important, but I’m fine with solo activities" },
      { id: 31, text: "I enjoy it occasionally" },
      { id: 32, text: "Not important, I prefer other activities" }
    ]
  },
  {
    id: 9,
    text: "What type of vacation do you prefer with your partner?",
    options: [
      { id: 33, text: "Adventure vacations (hiking, exploring)" },
      { id: 34, text: "Cultural vacations (museums, historical sites)" },
      { id: 35, text: "Relaxing vacations (beaches, resorts)" },
      { id: 36, text: "Staycations or minimal travel" }
    ]
  },
  {
    id: 10,
    text: "How often do you enjoy going out socially with your partner?",
    options: [
      { id: 37, text: "Frequently, I love going out" },
      { id: 38, text: "Occasionally, depending on our mood" },
      { id: 39, text: "Rarely, I prefer staying in" },
      { id: 40, text: "Almost never, I prefer private time" }
    ]
  },
  {
    id: 11,
    text: "How important is having a successful career to you?",
    options: [
      { id: 41, text: "Extremely important, it’s a major priority" },
      { id: 42, text: "Moderately important, I value a balanced life" },
      { id: 43, text: "Not very important, I’m flexible" },
      { id: 44, text: "Not important, I prioritize other aspects of life" }
    ]
  },
  {
    id: 12,
    text: "How do you envision balancing family life and career in the future?",
    options: [
      { id: 45, text: "Family comes first, career takes a backseat" },
      { id: 46, text: "I strive for equal balance between both" },
      { id: 47, text: "Career comes first, but family is important too" },
      { id: 48, text: "Career will be my main focus" }
    ]
  },
  {
    id: 13,
    text: "What is your long-term financial goal as a couple?",
    options: [
      { id: 49, text: "Build significant wealth for a comfortable life" },
      { id: 50, text: "Achieve financial stability and moderate success" },
      { id: 51, text: "Live simply with enough to be comfortable" },
      { id: 52, text: "Financial goals are not a priority" }
    ]
  },
  {
    id: 14,
    text: "How do you feel about living in different places throughout life?",
    options: [
      { id: 53, text: "I love the idea of moving and exploring new places" },
      { id: 54, text: "I’m open to moving if necessary" },
      { id: 55, text: "I prefer settling in one place" },
      { id: 56, text: "I’m strongly attached to one location" }
    ]
  },
  {
    id: 15,
    text: "How important is it for you to have children?",
    options: [
      { id: 57, text: "Very important, I want a family" },
      { id: 58, text: "Somewhat important, but I’m flexible" },
      { id: 59, text: "Not very important, I’m undecided" },
      { id: 60, text: "Not important, I don’t want children" }
    ]
  },
  {
    id: 16,
    text: "How do you envision raising children in terms of responsibilities?",
    options: [
      { id: 61, text: "Both partners share equal responsibility" },
      { id: 62, text: "Shared responsibility, but with flexibility" },
      { id: 63, text: "I’m okay with one partner taking on more responsibility" },
      { id: 64, text: "One partner should primarily handle it" }
    ]
  },
  {
    id: 17,
    text: "How important is extended family involvement in your life?",
    options: [
      { id: 65, text: "Very important, I want strong family ties" },
      { id: 66, text: "Moderately important, but boundaries are needed" },
      { id: 67, text: "Somewhat important, but I prefer minimal involvement" },
      { id: 68, text: "Not important, I value independence" }
    ]
  },
  {
    id: 18,
    text: "How do you express love and affection?",
    options: [
      { id: 69, text: "Through physical touch" },
      { id: 70, text: "Through words of affirmation" },
      { id: 71, text: "Through acts of service" },
      { id: 72, text: "Through gifts or surprises" }
    ]
  },
  {
    id: 19,
    text: "How much time do you need alone versus time spent together?",
    options: [
      { id: 73, text: "I love spending most of my time with my partner" },
      { id: 74, text: "I prefer balance between alone time and together time" },
      { id: 75, text: "I need significant time alone" },
      { id: 76, text: "I prioritize personal space and independence" }
    ]
  },
  {
    id: 20,
    text: "How do you handle emotional challenges in a relationship?",
    options: [
      { id: 77, text: "I prefer talking things out immediately" },
      { id: 78, text: "I need time to process before discussing" },
      { id: 79, text: "I prefer resolving things on my own" },
      { id: 80, text: "I avoid confrontation and prefer letting things go" }
    ]
  },
  {
    id: 21,
    text: "How important is physical intimacy in a relationship?",
    options: [
      { id: 81, text: "Very important, it’s a key part of the relationship" },
      { id: 82, text: "Moderately important, but emotional intimacy is more important" },
      { id: 83, text: "Not very important, but I still value it" },
      { id: 84, text: "Not important, I prioritize other aspects of the relationship" }
    ]
  },
  {
    id: 22,
    text: "How do you handle disagreements or conflicts with your partner?",
    options: [
      { id: 85, text: "I prefer resolving conflicts immediately, even if it’s uncomfortable" },
      { id: 86, text: "I try to stay calm and talk things out after cooling down" },
      { id: 87, text: "I avoid conflict, but eventually discuss the issue" },
      { id: 88, text: "I tend to withdraw and avoid confrontation" }
    ]
  },
  {
    id: 23,
    text: "How important is regular communication with your partner?",
    options: [
      { id: 89, text: "Very important, I need frequent connection" },
      { id: 90, text: "Important, but I’m flexible depending on our schedules" },
      { id: 91, text: "Not very important, as long as there’s trust" },
      { id: 92, text: "I don’t need much daily communication" }
    ]
  },
  {
    id: 24,
    text: "How important is personal growth and self-improvement for you and your partner?",
    options: [
      { id: 93, text: "Extremely important, we should both strive for growth" },
      { id: 94, text: "Important, but it doesn’t need to be constant" },
      { id: 95, text: "Somewhat important, but I’m content with who we are" },
      { id: 96, text: "Not important, I believe we should accept each other as we are" }
    ]
  },
  {
    id: 25,
    text: "How do you feel about taking risks and making big life changes with your partner?",
    options: [
      { id: 97, text: "I’m excited about taking risks and trying new things" },
      { id: 98, text: "I’m open to changes, but I’m cautious" },
      { id: 99, text: "I prefer stability but will take calculated risks" },
      { id: 100, text: "I’m risk-averse and prefer stability above all" }
    ]
  }
];

export const QUESTIONS: Record<TestName, Question[]> = {
  personality: PERSONALITY_QUESTIONS,
  compatibility: COMPATIBILITY_QUESTIONS,
};

/** Qoupled's rule: one deal-breaker per question, three in total. */
export const MAX_DEALBREAKERS = 3;

/** Short names for the compatibility questions. */
export const TOPICS: Record<number, string> = {
  1: "Loyalty", 2: "Honesty", 3: "Faith", 4: "Sharing responsibilities", 5: "Managing finances",
  6: "Pets", 7: "Shared hobbies", 8: "Staying active", 9: "Holidays", 10: "Going out", 11: "Career",
  12: "Family and career balance", 13: "Financial goals", 14: "Where to live", 15: "Having children",
  16: "Raising children", 17: "Extended family", 18: "Showing affection", 19: "Time alone and together",
  20: "Emotional challenges", 21: "Intimacy", 22: "Handling disagreements", 23: "Staying in touch",
  24: "Personal growth", 25: "Taking risks",
};
