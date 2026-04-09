import OpenAI from 'openai';

const openai = new OpenAI({
  baseURL: 'https://api.deepseek.com/v1',
  apiKey: process.env.DEEPSEEK_API_KEY || '',
});

export async function generatePetMatch(
  lifestyle: string,
  livingSpace: string,
  activityLevel: string,
  household: string,
  experience: string,
  preferences: string
): Promise<string> {
  const prompt = `You are a pet adoption matchmaker AI. Based on the user's profile, recommend the perfect pet match and explain why.

User Profile:
- Lifestyle: ${lifestyle}
- Living Space: ${livingSpace}
- Activity Level: ${activityLevel}
- Household: ${household}
- Experience Level: ${experience}
- Preferences: ${preferences}

Provide a comprehensive recommendation including:
1. Recommended pet type(s) and breed(s)
2. Why this/these pets are ideal matches
3. Things to consider before adopting
4. Matching personality traits
5. Care requirements summary
6. Expected adoption timeline and preparation steps

Make it personalized, warm, and practical.`;

  const response = await openai.chat.completions.create({
    model: 'deepseek-chat',
    messages: [
      { role: 'system', content: 'You are a helpful pet adoption expert who helps people find their perfect pet companion.' },
      { role: 'user', content: prompt }
    ],
    temperature: 0.7,
    max_tokens: 800,
  });

  return response.choices[0]?.message?.content || 'Unable to generate recommendations at this time.';
}