# AI Scripto: Social Media Launch Kit
### AI Support Voice & Chatbot demo videos

Everything needed to publish the demo on every AI Scripto account. For each platform:
which file, title, description, hashtags, SEO keywords, tracking link, upload steps,
settings, and what to do after posting. Copy, paste and post.

After launch, follow [GROWTH-PLAN.md](GROWTH-PLAN.md) to grow followers, views and demo bookings.

> **Character limits and features change.** Everything here matched each platform's rules at
> the time of writing; if an upload screen shows a different limit, trust the app.

---

## 0. Before you start (15 minutes, once)

### Files

| File | Format | Length | Post on |
|---|---|---|---|
| `demo/output/social/aiscripto-demo-9x16.mp4` | 1080x1920 vertical | 1:09 | TikTok, Instagram Reels, YouTube Shorts, Facebook Reels, Pinterest, Stories |
| `demo/output/social/aiscripto-demo-4x5.mp4` | 1080x1350 portrait | 1:09 | Instagram feed (optional), LinkedIn, Threads, X |
| `demo/output/social/aiscripto-demo-16x9.mp4` | 1920x1080 landscape | 1:09 | X (alternative), website, email |
| `demo/output/final-demo.mp4` | 1920x1080 landscape | 3:47 | **YouTube (full video)**, Facebook Page video, LinkedIn (optional long version) |
| `demo/output/social/cover-16x9.jpg` | 1280x720 thumbnail | | **YouTube** thumbnail (full demo), Facebook Page video, X |
| `demo/output/social/cover-16x9-b.jpg` | 1280x720 thumbnail, variant B | | YouTube **Test & Compare** (A/B) against `cover-16x9.jpg` |
| `demo/output/social/cover-16x9-1920.jpg` | 1920x1080 thumbnail | | LinkedIn landscape video, website, email, presentations |
| `demo/output/social/cover-4x5.jpg` | 1080x1350 cover | | Instagram feed, LinkedIn (4:5 video), Threads, Facebook feed |
| `demo/output/social/cover-9x16.jpg` | 1080x1920 cover | | TikTok, Instagram Reels, YouTube Shorts, Facebook Reels, Pinterest, Stories |
| `demo/output/captions.srt` | subtitles | | YouTube, Facebook and LinkedIn subtitle upload for the **3:47 full demo** only |

### Accounts in this kit

| Platform | Account |
|---|---|
| Facebook | https://www.facebook.com/aiscriptoo |
| Instagram | https://www.instagram.com/aiscripto |
| X (Twitter) | https://x.com/aiscripto (twitter.com/aiscripto is the same account: post once) |
| LinkedIn | https://www.linkedin.com/company/aiscripto |
| YouTube | https://www.youtube.com/@aiscriptotech |
| TikTok | https://www.tiktok.com/@aiscripto |
| Pinterest | https://www.pinterest.com/aiscripto |
| Threads | https://www.threads.com/@aiscripto |

### Tracking links (use the right one per platform)

The base page is `https://www.aiscripto.com/ai-support-voice-chatbot`. The UTM tags show in Google
Analytics which platform brought each visitor and demo booking.

| Platform | Link |
|---|---|
| Facebook | https://www.aiscripto.com/ai-support-voice-chatbot?utm_source=facebook&utm_medium=social&utm_campaign=ai_support_demo |
| Instagram | https://www.aiscripto.com/ai-support-voice-chatbot?utm_source=instagram&utm_medium=social&utm_campaign=ai_support_demo |
| X | https://www.aiscripto.com/ai-support-voice-chatbot?utm_source=x&utm_medium=social&utm_campaign=ai_support_demo |
| LinkedIn | https://www.aiscripto.com/ai-support-voice-chatbot?utm_source=linkedin&utm_medium=social&utm_campaign=ai_support_demo |
| YouTube | https://www.aiscripto.com/ai-support-voice-chatbot?utm_source=youtube&utm_medium=video&utm_campaign=ai_support_demo |
| TikTok | https://www.aiscripto.com/ai-support-voice-chatbot?utm_source=tiktok&utm_medium=social&utm_campaign=ai_support_demo |
| Pinterest | https://www.aiscripto.com/ai-support-voice-chatbot?utm_source=pinterest&utm_medium=social&utm_campaign=ai_support_demo |
| Threads | https://www.aiscripto.com/ai-support-voice-chatbot?utm_source=threads&utm_medium=social&utm_campaign=ai_support_demo |

Where a link is shown in the caption itself (X, LinkedIn, Threads), long UTM links look messy.
Shorten them with a branded short link (e.g. `aiscripto.com/demo` redirecting to the UTM link)
or a link shortener such as Bitly.

### Profile check (do this first: the video sends people to your profile)

- **Bio / About:** "AI Support Voice & Chatbot: answers every customer 24/7, captures every lead. Book a free demo 👇"
- **Website / link in bio:** the platform's tracking link above (Instagram, TikTok and Threads only allow clickable links in the bio).
- **Profile picture:** the AI Scripto icon, consistent on every platform.
- **Contact:** Support@aiscripto.com in the contact or about section.

### Thumbnails / covers: what goes where

All covers use the same design: AI Scripto logo, a **LIVE DEMO** badge, the headline
**"NEVER MISS A LEAD AGAIN"** (variant B: **"STOP LOSING CUSTOMERS TO VOICEMAIL"**), the real dashboard,
the chat → "Lead captured" cards and a 24/7 badge. Logo, headline and visuals sit inside the centre
3:4 area that profile grids crop to, so they stay visible on the grid too.

| Platform | Upload this cover | How |
|---|---|---|
| YouTube full demo | `cover-16x9.jpg` (+ `cover-16x9-b.jpg` for A/B) | Details → Thumbnail → Upload; or "Test & Compare" with both |
| YouTube Short | `cover-9x16.jpg` | Mobile app → edit Short → Thumbnail (or pick the hook frame if upload is not offered) |
| TikTok | `cover-9x16.jpg` | Edit cover → **Upload from Photos** (if not offered, pick the hook frame at 0-2 s) |
| Instagram Reel | `cover-9x16.jpg` | Edit cover → Add from camera roll → check the grid crop |
| Facebook Reel / Page video | `cover-9x16.jpg` / `cover-16x9.jpg` | Edit cover → Upload image / Thumbnail → Upload |
| LinkedIn | `cover-4x5.jpg` (4:5 video) or `cover-16x9-1920.jpg` | Video settings → Thumbnail → Upload |
| X | `cover-16x9.jpg` | X does not take custom video covers on every account; it shows the first frame (the hook) otherwise |
| Pinterest | `cover-9x16.jpg` | Create Pin → Cover → upload / choose frame |
| Threads | none | Threads uses the first frame (the hook) |

Rebuild the covers after design changes:

```bash
cd demo/remotion && for t in thumb-16x9 thumb-16x9-b thumb-4x5 thumb-9x16; do npx remotion still src/index.ts $t ../output/thumbnails/$t.png; done
```

---

## 1. SEO keyword bank

Search on TikTok, YouTube, Instagram, Pinterest and LinkedIn reads your **title, caption,
spoken words, on-screen text and hashtags**. The video already says "AI support",
"voice and chatbot", "24/7", "leads" and "dashboard" out loud and on screen. Put these keywords
in the text fields below as well.

**Primary keywords (use in every title/description):**
AI chatbot for business · AI voice agent · AI receptionist · AI customer support ·
AI chatbot for website · 24/7 customer service · AI lead generation · AI Support Voice & Chatbot

**Secondary keywords:**
AI answering service · voice chatbot · conversational AI · lead capture chatbot ·
customer service automation · AI phone answering · chatbot for small business ·
AI appointment booking · AI customer service software · AI sales assistant

**Industry keywords (rotate per post / use for ads):**
AI chatbot for HVAC · AI receptionist for plumbers · AI for home services ·
answering service for contractors · electrician lead generation · AI receptionist for dental offices ·
real estate chatbot · AI for small business owners

**Agency / B2B keywords (LinkedIn, YouTube):**
white label AI chatbot · AI chatbot for agencies · multi-tenant chatbot platform ·
resell AI chatbot · AI SaaS for agencies

**Long-tail and question keywords (YouTube descriptions, Pinterest, blog):**
how to never miss a customer call · how to capture leads after hours ·
best AI chatbot for small business 2026 · AI chatbot that books appointments ·
how to answer website visitors 24/7 · voice chatbot for website · stop losing leads to voicemail

**Brand keywords (always include once):** AI Scripto · aiscripto · AI Support Voice & Chatbot

### Hashtag sets

| Set | Hashtags |
|---|---|
| **Core (every platform)** | #AIScripto #AIChatbot #AIVoiceAgent #CustomerSupport #LeadGeneration |
| **Small business** | #SmallBusiness #SmallBusinessTips #BusinessAutomation #EntrepreneurLife |
| **Home services** | #HVAC #Plumbing #Electrician #HomeServices #Contractor |
| **AI / tech** | #ArtificialIntelligence #AI #ConversationalAI #AItools #Chatbot |
| **Agency** | #WhiteLabel #DigitalAgency #MarketingAgency #SaaS |

Use **3-5 hashtags** on Instagram, TikTok, LinkedIn, Facebook and YouTube. Use **1-2** on X and
**1 topic tag** on Threads. Long hashtag lists now look like spam and can reduce reach.

---

## 2. YouTube: @aiscriptotech

Post **two videos**: the full 3:47 demo (ranks in search, lives on your channel) and the 69-second
Short (reaches new viewers in the Shorts feed). Link them to each other.

### 2A. Full demo (long video)

**File:** `demo/output/final-demo.mp4` · **Thumbnail:** `demo/output/social/cover-16x9.jpg`
(or a custom 1280x720 thumbnail with the text "Never Miss a Lead Again" + logo)

**Title** (max 100 characters; keyword first):
```
AI Chatbot & Voice Agent for Business: Full Demo | Never Miss a Customer Again | AI Scripto
```

Alternative titles to A/B test with YouTube's "Test & Compare" thumbnails/titles:
- `AI Receptionist That Answers Every Customer 24/7 (Live Demo) | AI Scripto`
- `How to Stop Losing Leads to Voicemail: AI Support Voice & Chatbot Demo`

**Description** (max 5,000 characters; the first 2 lines show above "more"):
```
Still sending customers to voicemail? Watch how AI Scripto's AI Support Voice & Chatbot answers every website visitor 24/7 by voice or chat, captures their name, phone and email, books the job, and puts every lead in one dashboard.

👉 Book your free demo: https://www.aiscripto.com/ai-support-voice-chatbot?utm_source=youtube&utm_medium=video&utm_campaign=ai_support_demo
✉ Support@aiscripto.com

In this demo you'll see:
✅ The problem: missed calls, slow replies and lost leads
✅ A live website conversation: question → instant answer → booked appointment in 30 seconds
✅ Automatic lead capture and AI conversation summaries
✅ Multi-tenant admin: manage every client business from one console (perfect for agencies)
✅ The business owner's dashboard: conversations, transcripts, lead pipeline, AI insights, CSV export and agent setup

⏱ Chapters
0:00 AI Scripto: AI Support Voice & Chatbot
0:07 The problem: missed calls & lost leads
0:29 The solution: answer every customer 24/7
0:51 Live demo: website chat books a job in 30 seconds
1:23 Multi-tenant admin for agencies
1:42 Business owner dashboard
1:52 Overview: conversations, leads & growth
2:08 Conversations: AI summaries, sentiment & transcripts
2:28 Lead pipeline: assign, follow up, close
2:53 AI insights: who to call first
3:07 Filters & CSV export to your CRM
3:17 Agent setup: greeting, tone & knowledge base
3:31 Book your free demo

Who it's for: HVAC, plumbing, electrical and home service companies, clinics, real estate, local service businesses, and digital agencies that want to offer an AI chatbot to their clients (white label, multi-tenant).

Key features:
• AI voice agent and website chatbot in one
• Answers in seconds, day or night, in 15+ languages
• Captures name, phone, email and service details automatically
• AI summaries, sentiment and intent for every conversation
• Lead pipeline, follow-ups and AI insights
• Your greeting, tone, services and knowledge base
• One-snippet website install

The demo uses sample data for a fictional company.

#AIChatbot #AIVoiceAgent #AIScripto
```

**Tags** (YouTube "Tags" field, max 500 characters):
```
AI chatbot, AI chatbot for business, AI voice agent, AI receptionist, AI customer support, AI chatbot for website, website chatbot, voice chatbot, AI answering service, 24/7 customer service, AI lead generation, lead capture, conversational AI, customer service automation, chatbot for small business, AI for HVAC, AI for plumbers, AI for home services, white label AI chatbot, AI chatbot for agencies, AI Scripto, aiscripto
```

**Step by step**
1. Go to YouTube Studio → **Create** → **Upload videos** → select `final-demo.mp4`.
2. Paste the **title** and **description**. Upload the **thumbnail**.
3. **Playlists:** create "AI Support Voice & Chatbot" and add the video.
4. **Audience:** "No, it's not made for kids".
5. Click **Show more**:
   - **Tags:** paste the tags.
   - **Language:** English. **Caption certification:** none.
   - **Subtitles:** "Upload file" → "With timing" → `demo/output/captions.srt`.
   - **Category:** Science & Technology. **Altered or synthetic content:** the narration is an AI voice but the content is not realistic footage of a real person or event, so "No" is acceptable. Tick "Yes" if you prefer to be fully transparent.
   - **License:** Standard YouTube License; **Allow embedding** on.
6. **Video elements:** add an **End screen** (from 3:31): Subscribe button + "Best for viewer" video, and add **Cards** at 0:51 and 3:31 linking to the Short.
7. **Visibility:** Public, or **Schedule** for Tuesday-Thursday, 12:00-3:00 PM US Eastern.
8. After publishing: **pin a comment**: "Want this on your website? Book a free demo 👉 [YouTube tracking link]".

### 2B. YouTube Short

**File:** `aiscripto-demo-9x16.mp4` · upload from the YouTube mobile app or Studio (vertical, under 3 min → it becomes a Short automatically)

**Title** (keep it under ~60 characters so it isn't cut off in the Shorts feed):
```
This AI Answers Every Customer 24/7 🤖📞 #Shorts
```

**Description:**
```
Stop losing customers to voicemail. AI Scripto's AI Support Voice & Chatbot answers calls and website chats 24/7, captures every lead and books jobs automatically.

Full demo ▶ (link the long video)
Free demo: https://www.aiscripto.com/ai-support-voice-chatbot?utm_source=youtube&utm_medium=shorts&utm_campaign=ai_support_demo

#AIChatbot #AIReceptionist #SmallBusiness #Shorts
```

**Step by step**
1. Upload the vertical file and paste the title and description. Tags: reuse the long-video tags.
2. In the mobile app, add a **thumbnail/cover frame** (pick the hook frame "Still sending customers to voicemail?").
3. **Related video:** select the full demo (it shows as a tappable link under the Short).
4. Publish 1-2 days after the long video; pin the same comment.

---

## 3. TikTok: @aiscripto

**File:** `aiscripto-demo-9x16.mp4` · **Cover:** pick the hook frame or upload `cover-9x16.jpg`

**Caption** (max 4,000 characters; the first line is what people read):
```
Still sending customers to voicemail? 📵 This AI answers every call and chat 24/7, books the job and captures the lead automatically 🤖 AI receptionist + website chatbot for small businesses, HVAC, plumbers & home services. Free demo 👉 link in bio

#AIChatbot #AIReceptionist #SmallBusiness #HVAC #AIScripto
```

**On-screen keywords:** already in the video ("AI support voice & chatbot", "24/7", "leads"). If
you add a text sticker in TikTok, use "AI receptionist for small business".

**Step by step**
1. TikTok app → **+** → **Upload** → select the vertical file → **Next**.
2. Do **not** add TikTok filters or extra text that covers the captions. Optional: lower the
   original sound to ~80% and add a trending sound at 5-10% (Sounds → Volume).
3. Paste the caption. Tap **Cover** → choose the hook frame (0-2 s).
4. **More options:**
   - **Location:** your business city (optional).
   - **AI-generated content:** turn on (the voiceover is AI). This is TikTok policy for AI-made content and does not reduce reach.
   - **Allow comments, Duet, Stitch:** on (more reach).
   - **Branded content:** off (it's your own brand).
5. **Post** Tuesday-Thursday, 6:00-9:00 PM US Eastern, or test 12:00 PM.
6. Make sure the **link in bio** is the TikTok tracking link (business accounts can add a website link).
7. Within the first hour, reply to every comment, and **pin** your own comment:
   "Want to see it on YOUR website? Free demo link in bio 🚀".

---

## 4. Instagram: @aiscripto

Post as a **Reel** (vertical), which also appears in the feed grid.

**File:** `aiscripto-demo-9x16.mp4` · **Cover:** `cover-9x16.jpg` (crop the grid preview to the centre)

**Caption** (max 2,200 characters; the first ~125 characters show before "more"):
```
Missed calls = missed money 💸 Here's how to answer every customer 24/7, even at 9 PM 👇

AI Scripto's AI Support Voice & Chatbot:
✅ Answers website visitors in seconds, by voice or chat
✅ Captures name, phone & email automatically
✅ Books the appointment and sends your team a summary
✅ Every conversation and lead in one dashboard

Perfect for HVAC, plumbing, electrical and home service businesses, plus agencies that manage many clients.

👉 Book a free demo: link in bio
✉ Support@aiscripto.com

#AIChatbot #AIReceptionist #SmallBusiness #HomeServices #AIScripto
```

**Step by step**
1. Instagram app → **+** → **Reel** → select the vertical file.
2. Keep the original audio. Optional: add a trending track at low volume.
3. **Next** → paste the caption → **Edit cover** → "Add from camera roll" → `cover-9x16.jpg`;
   check the **profile grid crop** (centre square).
4. **Tag people:** none. **Add topics:** "Artificial intelligence", "Small business" (if offered).
5. **Advanced settings:**
   - **Alt text / accessibility:** "Demo video of AI Scripto's AI voice and chatbot answering a customer, capturing a lead and showing the business dashboard."
   - **AI label:** turn on "AI info" (AI voiceover).
6. Turn on **"Also share to Facebook"** only if you do not plan a separate Facebook Reel (posting separately is better; see Facebook).
7. **Share** at 11:00 AM-1:00 PM or 7:00-9:00 PM US Eastern, Tuesday-Friday.
8. **After posting:**
   - Share the Reel to your **Story** with a **Link sticker** (Instagram tracking link) and a poll: "Do you miss calls after hours? Yes / No".
   - Pin the Reel to the top of your profile grid.
   - Add it to a **Highlight** called "Demo".
   - Update the bio link to the Instagram tracking link.

**Optional carousel post (2-3 days later):** the cover + 5 screenshots from the dashboard
(overview, conversations, leads, insights, admin) with the same caption, ending in a "Book a free demo" slide.

---

## 5. Facebook: facebook.com/aiscriptoo

Post **two pieces**: a Reel (reach) and the full demo as a Page video (watch time and ads).

### 5A. Facebook Reel

**File:** `aiscripto-demo-9x16.mp4`

**Description:**
```
Still sending customers to voicemail? 📵

AI Scripto's AI Support Voice & Chatbot answers every website visitor 24/7, captures their contact details, books the job and gives you one dashboard for every lead. Built for small businesses, HVAC, plumbing, electrical, home services and agencies.

👉 Free demo: https://www.aiscripto.com/ai-support-voice-chatbot?utm_source=facebook&utm_medium=social&utm_campaign=ai_support_demo

#AIChatbot #AIReceptionist #SmallBusiness #AIScripto
```

**Step by step (Meta Business Suite is easiest)**
1. business.facebook.com → **Create Reel** → select the AI Scripto Page (and untick Instagram if you already posted there).
2. Upload the vertical file, paste the description, choose the cover frame or upload `cover-9x16.jpg`.
3. **Settings:**
   - **AI label:** on (AI voiceover).
   - **Audience:** Public.
   - **Collaborator:** none.
4. **Schedule:** Tuesday-Thursday, 9:00 AM-1:00 PM US Eastern.

### 5B. Full demo video on the Page

**File:** `final-demo.mp4` · **Title:** `AI Chatbot & Voice Agent for Business: Full Demo | AI Scripto`

**Description:** use the YouTube description (replace the link with the Facebook tracking link).

**Step by step**
1. Business Suite → **Create post** → **Add video** → `final-demo.mp4`.
2. Add the **title**, description, **thumbnail** (`cover-16x9.jpg`) and **Tags** (the YouTube tags, if the field is offered).
3. **Subtitles:** upload `demo/output/captions.srt` (Video settings → Captions → Upload SRT, language English).
4. Add a **call-to-action button** if offered: "Learn more" or "Book now" → Facebook tracking link.
5. Publish, then **pin** it to the top of the Page ("Pin to top of Page").
6. Set the Page's main button to **"Book now"** or **"Learn more"** → demo link.

**Boost (recommended):** boost the post that performs best after 48 hours. Settings: $5-10/day for 7 days;
goal "Get more website visitors"; audience **United States**, age 25-65; interests "Small business",
"Entrepreneurship", "HVAC", "Plumbing", "Home improvement", "Business owners".

---

## 6. LinkedIn: linkedin.com/company/aiscripto

LinkedIn is your **B2B and agency** audience: lead with the business problem, not hype.

**File:** `aiscripto-demo-4x5.mp4` (fills more of the mobile feed than 16:9) · **Thumbnail:** `cover-4x5.jpg`

**Video title** (in the upload settings):
```
AI Support Voice & Chatbot: Demo
```

**Post text** (max 3,000 characters; the first ~210 characters show before "see more"):
```
Most service businesses don't lose leads because demand is low. They lose them because nobody answers after 5 PM.

A homeowner's AC dies at 9 PM. They visit your website, call, hit voicemail, and call the next company. That job is gone.

We built AI Scripto's AI Support Voice & Chatbot to fix exactly that:
→ Answers every website visitor in seconds, by voice or chat, 24/7
→ Captures name, phone, email and the job details automatically
→ Books the appointment and sends your team an AI summary
→ Gives owners one dashboard: conversations, lead pipeline, AI insights, CSV export
→ For agencies: manage every client business from one multi-tenant console

70-second demo below 👇 (sample data)

Want to see it on your own website? Book a free demo: https://www.aiscripto.com/ai-support-voice-chatbot?utm_source=linkedin&utm_medium=social&utm_campaign=ai_support_demo
or email Support@aiscripto.com

#ArtificialIntelligence #CustomerExperience #LeadGeneration #SmallBusiness #AIScripto
```

**Step by step**
1. Go to the AI Scripto **Page** (as Page admin) → **Create** → **Video** → upload the 4:5 file.
2. **Settings (gear icon):**
   - **Video title:** paste the title above.
   - **Thumbnail:** upload `cover-4x5.jpg`.
   - **Captions:** the social video already has burned-in captions, so leave this empty. For the 3:47 version, attach `captions.srt` here.
   - **Alt text:** same as Instagram.
3. Paste the post text. Don't tag random people; do tag team members or partners who will engage.
4. Post Tuesday-Thursday, 8:00-10:00 AM US Eastern.
5. **After posting:**
   - Ask 3-5 team members to **comment** (not just like) within the first hour. Comments drive reach on LinkedIn.
   - **Repost from founders' personal profiles** with their own 2-line intro. Personal reposts usually outperform Page posts.
   - Add the video to the Page's **Featured** section.
6. **Agency angle (second post, a week later):** lead with "One AI chatbot platform for all your clients: white label, multi-tenant" and use the 1:23 admin section of the full demo.

**LinkedIn Ads (optional):** Video ad or Thought Leader ad; targeting: United States; job titles
Owner, Founder, Operations Manager, Office Manager; industries Construction, Consumer Services,
Facilities Services, Marketing Services; company size 1-200.

---

## 7. X (Twitter): x.com/aiscripto

**File:** `aiscripto-demo-4x5.mp4` (or 16:9) · free accounts can upload video up to 2:20, so 1:09 is fine.

**Post** (max 280 characters for free accounts; a link counts as 23):
```
Still sending customers to voicemail? 📵

Our AI answers every call & website chat 24/7, captures the lead and books the job. Then it puts every conversation in one dashboard.

70-sec demo 👇
https://www.aiscripto.com/ai-support-voice-chatbot

#AIChatbot #AI
```
Use the X tracking link, ideally shortened.

**Thread** (reply under your own post to extend reach):
1. `What it does: ✅ Voice + chat on your website ✅ Name, phone & email captured automatically ✅ AI summary for your team ✅ Lead pipeline + AI insights`
2. `Built for HVAC, plumbing, electrical & home services, plus agencies managing many clients (multi-tenant, white label).`
3. `Want it on your site? Free demo → https://www.aiscripto.com/ai-support-voice-chatbot ✉ Support@aiscripto.com`

**Step by step**
1. x.com → **Post** → media icon → upload the video. Add **alt text** ("Demo of AI Scripto's AI voice and chatbot").
2. Paste the post text, then add the thread replies with **+**.
3. Post weekdays 9:00 AM-12:00 PM US Eastern.
4. **Pin** the post to the profile.
5. Search "missed calls small business", "AI receptionist" and "HVAC marketing" and reply helpfully
   to 5-10 relevant conversations (no spam links).

---

## 8. Pinterest: pinterest.com/aiscripto

Pinterest is a **search engine**: titles and descriptions should read like search queries.

**File:** `aiscripto-demo-9x16.mp4` · **Cover:** `cover-9x16.jpg`

**Board:** create "AI for Small Business" (description: "AI tools, chatbots and automation for small
business owners, contractors and home service companies.")

**Title** (max 100 characters):
```
AI Chatbot for Small Business: Answer Every Customer 24/7 (Demo)
```

**Description** (max 500 characters; the first ~50 characters matter most):
```
AI receptionist and website chatbot for small businesses, HVAC, plumbing and home services. AI Scripto's AI Support Voice & Chatbot answers every customer 24/7 by voice or chat, captures leads automatically and books appointments. See the 70-second demo and book a free demo. #AIChatbot #SmallBusinessTips #BusinessAutomation
```

**Destination link:** the Pinterest tracking link.

**Step by step**
1. Make sure the profile is a **Business account** and claim the website aiscripto.com (Settings → Claimed accounts) so pins get attribution.
2. **Create** → **Create Pin** → upload the vertical video → choose the cover.
3. Paste the title, description and link; choose the board.
4. **Alt text:** same as Instagram. **Tagged topics:** "Small business", "Artificial intelligence", "Business tips" (if offered).
5. Publish now, then make 2-3 more pins over the following weeks: the cover image plus dashboard
   screenshots, each with a different keyword title ("AI receptionist for plumbers", "How to capture leads after hours").

---

## 9. Threads: @aiscripto

**File:** `aiscripto-demo-4x5.mp4` (or 9:16)

**Post** (max 500 characters; one **topic tag** per post):
```
Real talk: how many customers called your business after 5 PM this week… and got voicemail? 📵

We built an AI that answers every website visitor 24/7 by voice or chat, captures their details and books the job. Here's the 70-second demo 👇

Free demo: link in bio
```
**Topic tag:** `AI` (or "Small Business")

**Step by step**
1. Threads app → **New thread** → attach the video → paste the text → add the topic.
2. Reply to your own post with the tracking link (links in a reply get less penalty than in the first post).
3. Post at 12:00-2:00 PM US Eastern. Reply to every comment within the first hour.
4. Ask a question in a follow-up thread the next day ("What's your #1 reason customers don't book?") to keep conversations going.

---

## 10. Launch schedule (week 1)

US Eastern times. Space posts out so each platform gets its own first hour of attention.

| Day | Morning | Midday / afternoon | Evening |
|---|---|---|---|
| **Mon** | Update all bios/links; claim website on Pinterest | YouTube: full demo (scheduled 2 PM) | |
| **Tue** | LinkedIn Page post (9 AM) + founder reposts | Facebook full demo video, pin to Page (12 PM) | TikTok (7 PM) |
| **Wed** | X post + thread (10 AM) | Instagram Reel (12 PM) + Story with link | |
| **Thu** | YouTube Short (12 PM), linked to the full demo | Facebook Reel (1 PM) | TikTok: second post or reply video to a comment (7 PM) |
| **Fri** | Pinterest pin (10 AM) | Threads (1 PM) | Instagram Story recap + poll |
| **Week 2** | Boost the best Facebook/Instagram post; LinkedIn agency post | Instagram carousel; new Pinterest pins | TikTok/Shorts: 15 s teaser cut |

---

## 11. Engagement playbook

**Reply templates** (personalise; reply within 1 hour for the algorithm boost):
- Question about price: "Great question! Pricing depends on your volume. Book a free 15-min demo and we'll show it on your own website: [link] 🙌"
- "Is it a real person?": "It's AI! It answers instantly, 24/7, and hands every lead to your team with a summary."
- "Does it work for [industry]?": "Yes! It's trained on your own services, hours and FAQs. We've built it for [industry]-style businesses. Want a quick demo?"
- Skeptic: "Totally fair. That's why the demo's free. See it answer *your* customers before you decide."

**DM / follow-up message:**
> Thanks for checking out our AI Support Voice & Chatbot! Want me to set up a free demo trained on
> your services so you can see it on your own website? Here's the link: [tracking link]

**Comment-to-lead:** on TikTok and Instagram, add "Comment DEMO and we'll send you the link"; reply to each "DEMO" comment by DM.

---

## 12. Measure (check at 48 hours, 7 days, 30 days)

| Metric | Where | Good sign |
|---|---|---|
| 3-second hold / swipe-away rate | TikTok, Reels, Shorts analytics | >60% stay past 3 s (the hook works) |
| Average watch time | All platforms | >50% of the 69 s video |
| Profile visits & link clicks | Instagram, TikTok, Pinterest | Rising after each post |
| Website sessions by source | Google Analytics → UTM `ai_support_demo` | Which platform sends visitors |
| Demo bookings | Your booking tool / CRM | The real goal: compare cost per booking |
| Comments & shares | All | Conversations = reach |

Double down on the platform with the best **cost per demo booking**, not the most views.

---

## 13. Final checklist before each post

- [ ] Right file for the platform (vertical / 4:5 / 16:9 / full demo)
- [ ] Title and first line include a primary keyword ("AI chatbot", "AI receptionist", "AI voice agent")
- [ ] Brand mentioned once: **AI Scripto** / **AI Support Voice & Chatbot**
- [ ] Tracking link for **that** platform (or "link in bio" with the bio link updated)
- [ ] 3-5 hashtags (1-2 on X, 1 topic on Threads)
- [ ] Cover / thumbnail set; alt text added
- [ ] AI-content label on where offered (AI voiceover)
- [ ] Subtitles uploaded for the 3:47 full demo (YouTube/Facebook/LinkedIn)
- [ ] Comment pinned with the demo link
- [ ] Someone available to reply to comments for the first hour
- [ ] Contact visible: **Support@aiscripto.com**

> **Disclaimer to keep:** the demo uses sample data for a fictional company ("Summit Pro Home Services").
> The phrase "(sample data)" or "The demo uses sample data" is already in the longer descriptions; keep it.
