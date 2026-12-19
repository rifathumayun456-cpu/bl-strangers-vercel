# BL STRANGERS — Fixed Vercel Project

এই ZIP-টি Vercel + Upstash Redis ভিত্তিক Next.js App Router প্রজেক্ট। ZIP extract করলে `package.json`, `app/`, `lib/`, `vercel.json` সরাসরি root-এ থাকবে—অতিরিক্ত outer folder নেই।

## এই সংস্করণে
- Department নিজে লিখে প্রবেশ
- Subject/Course নিজে লিখতে পারবেন (ঐচ্ছিক)
- Hall, Session, fixed dropdown নেই
- Same Department / Other Departments / Any Department matching
- Anonymous ID, live text chat (short-interval polling), Next, End, Report, Block
- Upstash Redis দিয়ে queue, room, messages

## Deploy করার আগে
1. Upstash Console-এ Redis database তৈরি করুন।
2. Vercel Project > Settings > Environment Variables-এ যোগ করুন:
   - `UPSTASH_REDIS_REST_URL` = Upstash REST URL
   - `UPSTASH_REDIS_REST_TOKEN` = Upstash REST Token
   Environment: Production, Preview, Development.
3. GitHub repository root-এ ZIP-এর ভেতরের সব ফাইল upload করুন। **`package.json` এবং `app` folder repository root-এ সরাসরি থাকতে হবে।**
4. Vercel-এ Import Project করুন। Framework Next.js, Root Directory `./`, Build Command default (`npm run build`) রাখুন। Deploy করুন।

## Test checklist
- দুইটি আলাদা browser / incognito session-এ আলাদা user তৈরি করুন।
- একই Department দিয়ে Same Department mode-এ match পরীক্ষা করুন।
- ভিন্ন Department দিয়ে Other Departments পরীক্ষা করুন।
- দুই পাশে message, Next, End, Report পরীক্ষা করুন।

## গুরুত্বপূর্ণ সীমাবদ্ধতা ও নিরাপত্তা
এটি একটি MVP; নিখুঁত বা production-certified নয়। Matching queue-এর race condition handling সরল, client token localStorage-এ থাকে, report review/admin dashboard নেই, rate limiting ও advanced moderation নেই। Public launch-এর আগে এগুলো যোগ ও security review করা প্রয়োজন। Chat messages এবং session data Redis TTL-এ সর্বোচ্চ প্রায় ১ ঘণ্টা থাকে (report list সীমিত)।

Vercel Hobby ও Upstash Free-এর quota/terms পরিবর্তিত হতে পারে। 1,000–2,000 simultaneous users-এর ক্ষমতা এই free stack-এ নিশ্চিত করা যাচ্ছে না; load test ছাড়া এমন প্রতিশ্রুতি দেওয়া যাবে না।
