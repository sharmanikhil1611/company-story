# Tarangini Packaging filings web page

**Created:** 12/29/2026 22:20:13  
**Updated:** 12/30/2026 15:56:53  
**Exported:** 12/30/2026 16:00:40  
**Link:** [https://claude.ai/chat/6a33330b-f0c8-3ae6-bad8-af9c08af5ead](https://claude.ai/chat/6a33330b-f0c8-3ae6-bad8-af9c08af5ead)  

## User:

> 12/29/2026 22:20:14

```text
# A company’s story

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Friday, 1 January at 11:59 pm India time**.

## The task: tell a company’s story

Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

- Show what happened to the company, year by year
- Show how revenue and profit changed
- Find the problems hidden in the data, and tell the reader how you handled them
- Make it work as well on a phone as on a laptop

[**Download the filings (JSON)**](https://careers.filesure.in/public/data/filings.json)



Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We know every problem we put in the data. We’ll check which ones you found.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

ye ek project mila h banane ko step by step smjhao kya krna h
```

> File: filings.json

## Assistant:

> 12/29/2026 22:20:37

> Data ki unit aur date ki galtiyan dekh rahe hain.
>
> - Data ki unit aur date ki galtiyan dekh rahe hain.
> - **Done**

**Kaam ye hai:** ek made-up company (Tarangini Packaging) ki filings ka JSON diya hai. Usse aisa web page banana hai jise business owner 1 minute me samajh jaye: saal-dar-saal kya hua, revenue aur profit kaise badle, aur data me kya gadbad hai.

Deadline **Friday, 1 January, 11:59 pm IST** hai, aur kaam lagbhag 3 ghante ka hai.

## Step 1: Data samjho (30 min)

Ye sabse important hissa hai, kyunki wo check karenge ki aapne kitni problems pakdi. JSON khol ke ye khud verify karo:

| Problem | Kya karna chahiye |
|---|---|
| `S1081` do baar hai, date format alag | Ek hatao, date ko ek format me karo |
| Units alag hain: rupees, lakhs, crores | Sabko ek unit me badlo |
| FY 2023-24 me revenue 8.91 "lakhs" hai, shayad crores hona tha | "Suspected error" dikhao, original value bhi dikhao |
| FY 2020-21 ke accounts nahi hain | Gap dikhao, andaaze se number mat bharo |
| FY 2021-22 ke do accounts hain (ek "Revised") | Revised use karo, purana bhi batao |
| Loan repaid (30 Jun 2019) loan register (20 Jan 2020) se pehle hai | Flag karo. ID `S1190` dekh ke lagta hai date galat ho sakti hai |
| Kai saalon ke annual return nahi hain | Likho "is data me nahi mila", company ko defaulter mat bolo |

Ek baat aur: FY 2016-17 poora saal nahi tha (company July 2016 me bani), isliye agle saal ki growth seedhi compare nahi hoti.

## Step 2: Page ka design socho (20 min)

Upar se neeche ye order rakho:
1. **Summary:** 2-3 line me company ki kahani
2. **Chart:** revenue aur profit, missing saal khaali
3. **Timeline:** saal-wise events (directors, shares, loan)
4. **Data issues:** kya mila aur aapne kaise handle kiya

## Step 3: AI se banwao (1.5 ghante)

Logic ko alag hisson me rakho:

**JSON → validate → clean karo → problems dhundo → page dikhao**

Rules general hone chahiye, sirf `S1081` jaisi IDs ke liye hardcoded nahi. Ek upload ya paste option bhi do, taaki **khaali, galat aur bahut lambe input** par page ka behaviour dikh sake.

## Step 4: Test aur deploy (30 min)

Phone width par check karo, numbers JSON se milao, code public GitHub repo me push karo, aur Vercel, Netlify ya GitHub Pages par live karo. Link incognito window me khol ke dekho.

## Step 5: Submit karo

- Live link
- GitHub repo
- **Saari AI chats** `.md` file me, `ai-chats` folder me (ye chat bhi)
- 5-10 min ki video, camera on. **Script padhni nahi hai**, sirf kuch points likh lo

**Tip:** 35 marks "AI steering" ke hain. AI ka pehla jawab aankh band karke accept mat karo. Sawaal poochho, numbers check karo, aur jahan AI galti kare wo note kar lo, kyunki video me wahi dikhana hai.

Aapko coding kitni aati hai, aur kis me (HTML/JavaScript, React, ya bilkul nahi)? Uske hisaab se tech stack choose karke build shuru karte hain.

## User:

> 12/29/2026 23:12:46

to hame basically krna ye h ki data clean krna h fhir frontend se use data ko rakhna h for table graph insbm fhir base problem dhundhni h or agar last m ek or data entry krni ho to ho jaye am i right?

## Assistant:

> 12/29/2026 23:12:51

**Haan, kaafi had tak sahi.** Bas do sudhaar:

**1. Problems baad me nahi, cleaning ke saath hi dhundhni hain.** Agar pehle data saaf kar diya, to duplicate ya galat unit ka saboot hi mit jayega. Original data ko mat badlo, aur har badlav ka note rakho:

`Raw JSON → check + clean (saath me issues ki list) → story, chart, timeline, issues`

**2. "Ek aur data entry" task me nahi maangi gayi.** Unhone ye poochha hai ki input **khaali, galat ya bahut lamba** ho to page kya dikhata hai. Iske liye "JSON upload ya paste karo" wala option kaafi hai:

| Input | Page kya kare |
|---|---|
| Khaali | "No filings found" message |
| Toota hua JSON | Saaf error message, blank screen nahi |
| Kisi filing me field missing | Baaki data dikhao, us filing ko issues me likho |
| Bahut saari filings | Layout na toote, lambi list collapse ho jaye |

Manual entry form banaoge to extra validation aur testing lagegi, isliye abhi chhod do.

Iske alawa sirf table aur graph kaafi nahi honge. Sabse upar **seedhi bhasha me kahani** honi chahiye, jaise "revenue badha, beech me ek saal loss hua", kyunki task ka naam hi "company ki story" hai.

Backend ya database ki zaroorat nahi hai, sab kuch browser me ho sakta hai. Agar theek lage to **plain HTML, CSS aur JavaScript** se shuru karein, ya aapko React aata hai?

## User:

> 12/29/2026 23:26:13

mujhe kuch nhi ata h tumhi mujhe batao kese kya krna h step by step

## Assistant:

> 12/29/2026 23:26:22

> Weighing how to guide a beginner through building the app.
>
> - Weighing how to guide a beginner through building the app.
> - **Done**

Koi baat nahi. Code main likhne me madad karunga, aapko **samajhna aur check karna** hai, kyunki video aur live round me aapse hi poochha jayega. Koi software install karne ki zaroorat nahi.

## Poora raasta

1. Account banana aur data samajhna
2. Data clean karne wala code aur uski checking
3. Page banana (kahani, chart, timeline, problems)
4. Phone aur galat input par testing
5. Online daalna (GitHub Pages)
6. Chats save karna aur video banana

## Abhi sirf Step 1 (15-20 min)

**A.** [github.com](https://github.com) par free account banao. Yahin aapka code rahega aur yahin se website live hogi.

**B.** `filings.json` ko Notepad me kholo. Har `{ ... }` ek filing hai, yaani company ka bhara hua ek form:

- `form`: kaunsa form hai
- `filed`: kab bhara
- `financial_year`: kis saal ka hai (April se March)
- `revenue`: kul kamaai (bikri)
- `profit`: kharche ke baad bacha paisa, minus matlab nuksaan
- `unit`: number rupees, lakhs ya crores me hai (1 crore = 100 lakhs)

**C.** Sirf `"form": "Accounts"` wali entries dekho aur kaagaz par ek table banao: **saal, revenue, unit, profit**. Phir teen cheezein dhundho:

- Kaunsa saal **gayab** hai?
- Kaunsa saal **do baar** aaya hai?
- Kaunsa number baaki saalon ke saamne **ajeeb** lagta hai?

Maine upar jawab bataye the, par khud dekhoge to video me apne shabdon me samjha paoge.

## Jawab me mujhe ye bhejo

**Aapki table, aur ek line me ki aapko sabse ajeeb kya laga aur kyun.** Uske baad Step 2 me hum cleaning ke rules tay karenge, jaise revised accounts aane par kaunsa number maanna hai, aur phir code banayenge.

## User:

> 12/30/2026 13:40:12

saal, revenue, unit, profit
ye saal mtlb fy h ya filed h

## Assistant:

> 12/30/2026 13:40:15

**FY (`financial_year`)** lena hai. FY batata hai ki kamaai **kis saal ki** hai, jabki `filed` sirf ye batata hai ki form **kab jama hua**.

Example:

`"filed": "2017-10-28", "financial_year": "2016-17"`

Yahan form 2017 me bhara gaya, par revenue April 2016 se March 2017 wale saal ka hai. Isliye table me **2016-17** likho.

`filed` date ko abhi table me mat daalo, wo do jagah kaam aayegi:

- **Same FY do baar ho**, to pata chalega ki kaunsa baad me bhara gaya.
- **Loan, director jaise events** me `financial_year` `null` hai, to timeline me unki `filed` date use hogi.

## User:

> 12/30/2026 13:45:10

bn gya table bheju?

## Assistant:

> 12/30/2026 13:45:12

Haan, bhejo. Saath me ek line ye bhi likhna ki **sabse ajeeb kya laga aur kyun**.

Table waise hi bhejo jaisi banayi hai, photo bhi chalegi. Galti hui to saath me theek kar lenge.

## User:

> 12/30/2026 13:51:09

![WhatsApp Image 2026-12-30 at 13.50.20.jpeg](https://claude.ai/api/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/files/9cf1e669-4ea1-4934-b935-76ca613e48ef/preview)

ye h table

## Assistant:

> 12/30/2026 13:51:14

> Found a duplicate entry and a unit mismatch.
>
> - Found a duplicate entry and a unit mismatch.
> - **Done**

**Bahut badhiya, table bilkul sahi hai.** Aapne do cheezein sahi pakdi: `S1081` do baar hai, aur units alag-alag hain.

Teen cheezein aapki table me hi chhupi hain:

1. **2019-20 ke baad seedha 2021-22** aaya hai, yaani **2020-21 gayab** hai.
2. **2021-22 do baar** hai, par numbers alag hain (402.9 aur 412.9). Ye `S1081` jaisa copy nahi hai. `S1171` me `"note": "Revised"` likha hai, yaani sudhara hua form.
3. **Ek number ajeeb hai**, jo units barabar karne par dikhega.

## Ab aapka agla kaam (10 min)

Sab numbers ko **crore** me badlo:

- **rupees → crore:** 1,00,00,000 se divide karo
- **lakhs → crore:** 100 se divide karo
- **crores:** waise hi rehne do

Example:

| FY | Original | Crore me |
|---|---|---|
| 2016-17 | 1840000 rupees | 0.184 |
| 2017-18 | 96.4 lakhs | 0.964 |
| 2022-23 | 6.38 crores | 6.38 |

Baaki saalon ka **revenue** aap nikaalo. 2021-22 ke liye Revised wala (412.9) lo.

Phir crore wale numbers upar se neeche padho aur batao: **kaunsa saal achanak toot-ta hua dikhta hai, aur aapke hisaab se kyun?**

## User:

> 12/30/2026 14:36:21

2019-2020  and 2023-24 toot ta hua dikhata h

## Assistant:

> 12/30/2026 14:36:28

**Dono sahi observation hain, par dono alag tarah ke hain.**

| FY | Revenue (crore) | Profit (crore) |
|---|---|---|
| 2018-19 | 2.147 | 0.182 |
| **2019-20** | **1.983** | **-0.226** |
| 2021-22 | 4.129 | 0.298 |
| 2022-23 | 6.38 | 0.54 |
| **2023-24** | **0.0891** | **0.0077** |
| 2024-25 | 11.246 | 1.023 |

**2019-20:** revenue thoda gira (lagbhag 8%) aur company loss me gayi. Ye business me ho sakta hai, isliye ye **kahani ka hissa** hai, data ki galti maanne ki koi wajah nahi.

**2023-24:** revenue 6.38 crore se seedha 0.09 crore (lagbhag 99% neeche), aur agle saal 11.25 crore. Ye **data ki galti lagti hai**. Agar unit "lakhs" ki jagah "crores" ho, to 8.91 crore aata hai, jo 6.38 aur 11.25 ke beech bilkul fit baithta hai.

Par ye hamara andaaza hai, pakka saboot nahi. Isliye page par ye karenge:

> Chart me 8.91 crore dikhayenge, "unit corrected, please verify" mark ke saath, aur likhenge ki filing me 8.91 lakhs likha tha.

## Step 2 poora, ab code

Cleaning ke rules:

1. Bilkul same filing do baar ho to ek rakho.
2. Same FY me Revised ho to wahi lo, purana bhi dikhao.
3. Sab paisa crore me.
4. Shak wala unit ho to mark karo aur original dikhao.
5. Missing saal khaali rakho.

Loan wali date aur annual return ki problem code me saath-saath pakdenge.

Code **HTML, CSS aur JavaScript** me banayenge, bina kuch install kiye. **"haan"** likho, to main cleaning wala code bana kar aapke data par chalaunga, aur aap uske numbers apni table se milaoge.

## User:

> 12/30/2026 14:44:25

ok

## Assistant:

> 12/30/2026 14:44:51

> Checking the skill guidance before writing code.
>
> - Checking the skill guidance before writing code.
> - **Done**

Theek hai, ab main cleaning wala code banakar aapke data par chalata hoon.

> Checking the record order against filing dates.
>
> - Read frontend guidance before writing project code
> - Checking the record order against filing dates.
> - Write cleaning code and run on the filings
> - Presenting file(s)...
> - **Done**

Cleaning code ban gaya (`clean.js`), aur maine ise aapke data par chala liya. Ab **aap check karo**, isi ko AI steering kehte hain.

| FY | Revenue (crore) | Profit (crore) |
|---|---|---|
| 2016-17 | 0.184 | -0.031 |
| 2017-18 | 0.964 | 0.041 |
| 2018-19 | 2.147 | 0.182 |
| 2019-20 | 1.983 | -0.226 |
| 2020-21 | data nahi | data nahi |
| 2021-22 | 4.129 | 0.298 |
| 2022-23 | 6.380 | 0.540 |
| 2023-24 | 8.910 (sudhara hua) | 0.770 |
| 2024-25 | 11.246 | 1.023 |

Code ne ye problems pakdi:

- `S1081` ki date alag format me thi, aur wo filing do baar thi.
- 2021-22 ke do accounts hain, baad wala (`S1171`) liya.
- 2023-24 ka unit galat lag raha hai.
- 2020-21 ke accounts gayab hain.
- Kuch saalon ke annual return is data me nahi hain.
- `S1190` me loan register hone se pehle hi repaid dikh raha hai.

**Do baatein samajh lo, video me pooch sakte hain:**

- 2023-24 me revenue ke saath **profit ko bhi 100 se guna** kiya, kyunki dono ek hi unit me bhare gaye the.
- Ye sudhaar **andaaza** hai, isliye page par "please verify" likha jayega.

**Aapka check (5 min):** apni notebook se 2018-19 aur 2024-25 ka revenue khud 100 se divide karke is table se milao.

Mil jaye to socho: **business owner ko page khulte hi sabse pehle kaunsi 2-3 baatein dikhni chahiye?** Apne shabdon me likh ke bhejo, usi se page ka top section banayenge.

> File: [/mnt/user-data/outputs/clean.js](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Fclean.js)

## User:

> 12/30/2026 14:50:59

sbse phle owner dekhega ki 2019-20 m loss kyu hua itna to check krvayega 
2020-21 m kis problem ki wjh se revised krna pada data
and lastly 2023-24 m itni badi mistake kese hui means pura data hi change ho gya h or verify krne ko bola jaa rha h

## Assistant:

> 12/30/2026 14:51:05

> Checking which year the revision applies to.
>
> - Checking which year the revision applies to.
> - **Done**

**Teeno sawaal bilkul owner wale hain.** Bas ek sudhaar: **revised accounts 2021-22 ke hain**, 2020-21 ke nahi. 2020-21 ke to accounts is data me **hain hi nahi**.

Aur data ye nahi batata ki **kyun** hua. Isliye page wahi bolega jo pata hai, wajah khud se nahi banayega:

| Sawaal | Data se kya pata hai | Kya nahi pata |
|---|---|---|
| 2019-20 me loss | Revenue 2.15 se 1.98 crore hua, aur 18.2 lakh profit se 22.6 lakh loss | Loss kyun hua |
| 2021-22 revised | Revenue 4.03 se 4.13 crore hua, profit 31.5 se 29.8 lakh | Revise kyun kiya |
| 2023-24 ka unit | 8.91 "lakhs" likha hai, jo aas-paas ke saalon se match nahi karta | Galti kaise hui, aur galti hai bhi ya nahi |

2023-24 me **poora data nahi badla**, sirf us ek saal ka revenue aur profit, aur original value bhi page par dikhegi.

## Page ka top section

> **2016-17 me 18.4 lakh revenue se 2024-25 me 11.25 crore tak**
>
> - **2019-20 me loss:** 22.6 lakh ka nuksaan. Wajah filings me nahi di gayi.
> - **2021-22 ke accounts revise hue:** naye numbers use kiye gaye hain.
> - **2023-24 check karein:** unit galat lagta hai, filing se verify karein.

Page **English** me rakhenge, kyunki ye filesure.in ke users (CA, lawyer, business owner) ke liye hai. Uske neeche chart, saal-wise timeline aur saari data problems aayengi.

Ye order theek hai to **"page banao"** likho. Agar kuch badalna hai, jaise 2020-21 ka gap bhi top par dikhana, to abhi batao.

## User:

> 12/30/2026 14:54:22

mujhe ye batao ki hmne baaki data ki baat kyu nhi ki jese annual return , director joined , director left, loan registered, share allotment and incorporation

## Assistant:

> 12/30/2026 14:54:27

Achha sawaal hai. Unhe **chhoda nahi hai**. Ab tak hum paise wale numbers clean kar rahe the, kyunki sabse zyada gadbad wahi thi. Baaki filings **year-by-year timeline** me aayengi, jo task ki pehli demand hai.

| Saal (filed date) | Kya hua | Owner ke liye matlab |
|---|---|---|
| Jul 2016 | Incorporation: Meera Joshi aur Arvind Rao, capital ₹1 lakh | Company shuru hui |
| Feb 2019 | Share allotment: 15,000 shares, ₹45 lakh aaye | Company me naya paisa aaya |
| Jun 2019 | ₹1.2 crore loan repaid (Sample Bank) | Date par shak hai |
| Jan 2020 | ₹1.2 crore loan registered (Sample Bank) | Company ne karz liya |
| Dec 2020 | Arvind Rao gaye, Farah Khan aayi | Director badla |
| 2017, 2018, 2023 | Annual return: shareholders 2, 2, phir 5 | Malik 2 se badh kar 5 hue |

Teen baatein dhyan rakhna:

- **Annual return** me yahan sirf shareholders ki sankhya hai. 2018 ke 2 aur 2023 ke 5 ke beech **kab** badle, ye pata nahi.
- **Share allotment aur shareholders badhne** ko hum jod kar nahi likhenge, kyunki data ye nahi kehta.
- **Timeline me loan** ko "please verify" mark ke saath dikhayenge.

Director badalna aur ₹45 lakh aana bade events hain, to inhe timeline me saaf dikhayenge. Top section chhota hi rahega.

Theek lage to **"page banao"** likho.

## User:

> 12/30/2026 14:57:47

or is code ko mene to chalaya hi nhi jo tumne phle diya tha

## Assistant:

> 12/30/2026 14:57:52

Haan, aur abhi zaroorat bhi nahi thi. Wo table **maine apne yahan code chala kar** nikali thi. `clean.js` sirf andar ka logic hai, use kholne par koi page nahi dikhega.

Par video ke liye aapko khud chalakar dekhna achha rahega (5 min, laptop par Chrome chahiye):

1. Chrome me naya tab kholo, **F12** dabao aur **Console** tab par jao.
2. `clean.js` ko Notepad me kholo, **sab copy** karke Console me paste karo, Enter dabao. Chrome paste rokne ki warning de, to `allow pasting` type karke Enter karo.
3. Ab ye line likho, Enter dabao:
```js
d =
```
ke aage `filings.json` ka **poora content paste** karo, yaani `d = { ... }`, phir Enter.

4. Aakhir me ye chalao:
```js
r = cleanFilings(d); console.table(r.years); r.issues
```

Aapko saal-wise table aur problems ki list dikhegi. Revenue ko meri table se milao.

**Ek test bhi karo:** `cleanFilings({})` likho. "No filings found." aana chahiye. Ye "khaali input" wala case hai.

Ho jaye to screenshot bhejo, ya atak jao to jo error dikhe wo bhejo. Iske baad page banate hain.

## User:

> 12/30/2026 15:02:59

ok page banate h

## Assistant:

> 12/30/2026 15:03:30

> Checking the hosting plan for static files.
>
> - Checking the hosting plan for static files.
> - **Done**

Ab page bana raha hoon: upar summary, phir chart, saal-wise timeline aur data problems.

> Ran command, presented file
>
> - Build the page and sample data, check syntax
> - Presenting file(s)...
> - **Done**

Page ban gaya, teen files me: `index.html` (page), `clean.js` (cleaning) aur `sample.js` (aapka data). Code ki syntax check ki hai, par **browser me abhi test nahi kiya**, wo aapka kaam hai.

**Chalane ka tarika:** teeno files ek hi folder me download karo, naam mat badlo, aur `index.html` par double-click karo.

**Ye check karke batao:**

1. Chart ke revenue aur profit aapki table se milte hain?
2. Neeche paste box me kuch bhi ulta-seedha (`abc`) likh ke **Show story** dabao. Error message aana chahiye.
3. Box khaali karke wahi button dabao.
4. `{"filings":[]}` paste karo. "No filings found." aana chahiye.
5. Phone view: Chrome me **F12**, phir **Ctrl+Shift+M**. Kuch side me kat to nahi raha?

Laptop aur phone view ke **screenshot bhejo**. Jo ajeeb lage wo apne shabdon me likhna, jaise "chart samajh nahi aa raha" ya "chhote saal ki bar dikhti hi nahi". Usse design sudharenge, aur wahi video me dikhane ke liye aapka asli AI steering example hoga.

> File: [/mnt/user-data/outputs/index.html](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Findex.html)

> File: [/mnt/user-data/outputs/clean.js](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Fclean.js)

> File: [/mnt/user-data/outputs/sample.js](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Fsample.js)

## User:

> 12/30/2026 15:08:47

![Tarangini Packaging Business Dashboard.png](https://claude.ai/api/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/files/b2b4a3d5-ccf7-40d2-aa6a-a50217ba64b6/preview)

mujhe to laga tha esa page banao tum

## Assistant:

> 12/30/2026 15:09:19

> Planning a redesign with honest, real data.
>
> - Planning a redesign with honest, real data.
> - **Done**

Layout aisa hi bana deta hoon, par is image ka **chart galat hai**: asli revenue 0.18 crore se shuru hota hai (4.5 nahi), aur 2019-20 ka loss isme gayab hai. Isliye design iska lunga aur numbers aapke data ke.

> Ran command, presented file
>
> - Apply dashboard layout with real data and run it
> - Presenting file(s)...
> - **Done**

Naya `index.html` aapki image jaise layout me hai: side menu, upar latest revenue aur profit ke cards, trend chart, recent filings aur directors. Purani `index.html` ko isse replace karo, baaki do files wahi rahengi. Code bina error ke chalta hai, par **dikhne me kaisa hai ye maine browser me nahi dekha**.

Image ki ye cheezein jaan-boojh kar nahi li:

| Image me | Kyun nahi |
|---|---|
| Seedha upar jaata chart | Numbers asli data se match nahi karte |
| Logo, tagline, "Registered in India" | Tagline aur logo filings me nahi hain, aur location bhi nahi di gayi |
| "Good morning", "Business Owner" profile | Page par koi login nahi hai |
| Help, "View All" | Inke peeche abhi koi page nahi, dabane par kuch nahi hota |

Maine wahan **"Look at these first"** aur **data problems** rakhe hain, kyunki marks unhi par milenge, aur image me ye dono nahi the.

**Video ke liye ye achha example hai:** "AI se bani design image sundar thi, par uska chart galat tha aur loss chhupa raha tha, isliye maine sirf layout liya." Pehle image ka chart khud apni table se milao, taaki ye baat apne shabdon me keh sako.

Ab laptop aur phone view ke **screenshot bhejo**, uske baad GitHub par daalenge.

> File: [/mnt/user-data/outputs/index.html](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Findex.html)

## User:

> 12/30/2026 15:11:09

![Tarangini Packaging Business Dashboard_1.png](https://claude.ai/api/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/files/951b272d-7dbe-4d1f-8d3a-2e10a1b80cc1/preview)

bhale hi ye page galat h data m lekin kitna interactive and premium looks h jo tumne abhi diya h vo isse bhut alag h acche se image ko dekho

## Assistant:

> 12/30/2026 15:11:52

> Planning the layout's interactive details.
>
> - Planning the layout's interactive details.
> - **Done**

Aapki baat sahi hai, maine sirf dhancha liya tha, look nahi. Ab image ke icons, banner, cards, filled chart aur status pills ke saath dobara bana raha hoon, data asli hi rahega.

> Ran command, presented file
>
> - Restyle page to match the mockup and run it
> - Presenting file(s)...
> - **Done**

Is baar `index.html` ko image ke kaafi kareeb banaya hai. Purani file replace karke browser refresh karo.

- **Look:** gradient sidebar aur icons, greeting, company banner aur boxes, icon wale cards, filled chart, status pills aur directors ke avatar.
- **Interactive:** chart ke kisi saal par mouse le jao ya tap karo to figures dikhenge, cards hover par uthte hain, aur "View all" aur menu us section tak le jaate hain.

Do cheezein image se alag dikhengi:

- **Chart seedhi line nahi hai.** Asli data me 2019-20 ka loss, 2020-21 ka gap aur 2023-24 par "verify" wala peela dot hai.
- **Logo ki jagah box icon hai**, aur boxes ki photo ki jagah simple drawing. Tagline, "India" aur login profile nahi daale, kyunki wo data ya page me hain hi nahi.

Code bina error ke chalta hai, par **design maine browser me dekh kar check nahi kiya**. Laptop aur phone view ka **screenshot bhejo**. Spacing, size ya rang me jo bhi image se alag lage, us jagah ko batao, wahi theek karenge.

> File: [/mnt/user-data/outputs/index.html](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Findex.html)

## User:

> 12/30/2026 15:14:49

![Screenshot 2026-12-30 at 3.14.38 PM.png](https://claude.ai/api/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/files/3399a248-e4fe-481e-be98-29fefe7b27ec/preview)

ye kis liye h ?

## Assistant:

> 12/30/2026 15:14:52

Ye **doosri company ka data daal kar dekhne** ke liye hai. Task me likha tha ki wo dekhenge: page **khaali, galat ya bahut lambe input** par kya dikhata hai. Iske bina wo ye check hi nahi kar sakte.

| Button | Kya karta hai |
|---|---|
| Choose file | Computer se koi JSON file uthata hai, aur story turant ban jaati hai |
| Bada box | Yahan JSON ka content paste kar sakte ho |
| Show story | Paste kiye data se page banata hai |
| Show sample company | Wapas Tarangini wala data dikhata hai |

**Khud try karo** (video me bhi dikha sakte ho):

1. Box me `abc` likh ke **Show story** dabao. "Not valid JSON" wala error aayega.
2. **Show sample company** dabao, page wapas aa jayega.

Aapke screenshot me ye hissa **baaki page ke comparison me saada** lag raha hai, buttons browser ke default wale hain. Main buttons ko page ke green style me kar sakta hoon aur is box ko **"Try another company"** ke peeche band rakh sakta hoon, taaki business owner ko pehli nazar me technical cheez na dikhe. Chahiye to **"haan"** likho.

## User:

> 12/30/2026 15:16:07

kya tum ek bilkul alag json file banao to acche se check ho jayega

## Assistant:

> 12/30/2026 15:16:21

> Listing test cases for currency, date and unit edge cases.
>
> - Listing test cases for currency, date and unit edge cases.
> - **Done**

Haan, ek nakli company bana raha hoon jisme alag tarah ki gadbad ho, aur use code par chala kar dekhta hoon.

> Ran command, presented file
>
> - Create a second test company and run the cleaning code
> - Presenting file(s)...
> - **Done**

`test-company.json` ban gayi. Maine ise cleaning code par chalaya hai, aur usne saari daali hui gadbad pakad li. Ab page par **Choose file** se ye file daalo aur milao:

| Page par kya dikhna chahiye | Kahan |
|---|---|
| Lamba company naam, layout toote bina | Sabse upar |
| Latest revenue ₹4.40 Cr, profit ₹31 lakh | Cards |
| 2019-20 aur 2022-23 me loss | "Look at these first" |
| 2021-22 par line tooti hui | Chart |
| 2023-24 par peela dot ("please verify") | Chart |
| Director sirf Ravi Nair (Sana Ali chali gayi) | Directors |
| Date format, duplicate, adhoora 2025-26, bina loan ke repayment | Data problems |

**Phone view me bhi yahi file daalo**, kyunki lamba naam wahin sabse zyada dikkat karta hai.

Ek **kami** bhi jaan lo: unit wali galti code tabhi pakadta hai jab us saal ke **pehle aur baad** dono ke accounts hon. Agar sabse pehle ya aakhri saal ka unit galat ho, to wo nahi pakdega. Ye jaan kar video me bolna achha rahega.

Sab match ho to **"sahi h"** likho aur GitHub par daalte hain. Kuch alag dikhe to screenshot bhejo.

> File: [/mnt/user-data/outputs/test-company.json](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Ftest-company.json)

## User:

> 12/30/2026 15:17:48

accha ye batao page pr saari jo information  h vo json file ke according hi change ho rhi h na koi problem to nhi h na ek baar confirm kr lo

## Assistant:

> 12/30/2026 15:18:03

> Checking duplicate IDs and status flags in the filings list.
>
> - Checking duplicate IDs and status flags in the filings list.
> - **Done**

Andaaze se "haan" nahi bolunga, pehle dono files ko page ke code se chala kar dekhta hoon.

> Checking a status flag in the filings table.
>
> - Render page with test and empty data, check for leftovers
> - Checking a status flag in the filings table.
> - **Done**

Ek galti mili: 2023-24 ka unit shak wala hai, phir bhi "Recent filings" table me uska status **"Filed"** dikh raha hai. Ise theek kar raha hoon.

> Ran command, presented file
>
> - Fix the status label and re-run
> - Presenting file(s)...
> - **Done**

Haan, company ki jaankari JSON ke hisaab se badalti hai. Maine test file page ke code se chalayi: naam, numbers, saal, directors aur problems sab nayi company ke aaye, **Tarangini ka kuch bhi bacha nahi**. `{"filings":[]}` par "No filings found." aaya.

Upar wali status galti theek kar di hai, isliye **nayi `index.html` purani se replace karo**.

Ye cheezein **JSON se nahi badalti**, aur ye sahi hai:

- Menu aur section ke headings
- Box wala icon aur drawing (sirf sajawat)
- Good morning / afternoon / evening, jo aapki ghadi se aata hai

**Ek baat dhyan rakho:** ye har tarah ke data ki guarantee nahi hai. Maine do companies aur khaali input check kiye hain, aur ye jaanch bina asli browser ke hui hai. Chart aur layout aapko apni aankhon se dekhna hoga.

Ab `test-company.json` browser me daal kar dekho. Sab theek lage to **"sahi h"** likho, phir GitHub par daalenge.

> File: [/mnt/user-data/outputs/index.html](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Findex.html)

## User:

> 12/30/2026 15:19:19

ok ab ek esa data json file tyaar kro jisme koi problem na ho ekdm shi shi file ho

## Assistant:

> 12/30/2026 15:19:30

> Checking the accounts data for completeness and consistency.
>
> - Checking the accounts data for completeness and consistency.
> - **Done**

Bilkul saaf data wali file bana raha hoon, taaki pata chale page bina wajah koi problem to nahi dikhata.

> Ran command, presented file
>
> - Create a clean test file and check the page
> - Presenting file(s)...
> - **Done**

`clean-company.json` ban gayi (Kaveri Textiles): lagataar 5 saal ke accounts aur annual returns, ek hi unit, aur loan pehle liya phir chukaya. Page ke code se chalane par **koi problem nahi mili**.

Upload karne par ye dikhna chahiye:

- Banner me hara label **"Our checks found no problems"**
- Latest revenue ₹4.55 Cr, profit ₹44 lakh
- Chart lagataar upar jaata hua, bina gap aur peele dot ke
- "Look at these first" wala box **nahi** dikhega
- Directors: Neha Verma aur Imran Sheikh

Is file se ek chhoti galti bhi pakdi gayi: saaf data par banner "0 data points to check" peele rang me likhta. Use theek kar diya hai, isliye **nayi `index.html` replace karo**.

Ab aapke paas video ke liye teeno cases hain:

| File | Kya dikhata hai |
|---|---|
| `filings.json` | Asli task ka data |
| `test-company.json` | Alag tarah ki problems |
| `clean-company.json` | Saaf data, koi jhootha alarm nahi |

Browser me check karke **"sahi h"** likho, phir GitHub par daalte hain.

> File: [/mnt/user-data/outputs/clean-company.json](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Fclean-company.json)

> File: [/mnt/user-data/outputs/index.html](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Findex.html)

## User:

> 12/30/2026 15:25:12

kya ye project Long data handling
kr sakta h ?

## Assistant:

> 12/30/2026 15:25:28

> Checking how long inputs affect the output layout.
>
> - Checking how long inputs affect the output layout.
> - **Done**

Task me "very long" input bhi hai, to bade data par chala kar check karta hoon.

> Ran 2 commands, presented file
>
> - Test with long data and fold long lists
> - Fix singular wording
> - Presenting file(s)...
> - **Done**

Haan. Maine **60 saal ke accounts aur 1,200 director entries** wali file page ke code se chalayi, aur bina error ke ek second se kam me ban gayi. Ye browser ke bahar ka test hai, isliye scroll aur layout aapko khud dekhna hoga.

Lambi lists se page bahut lamba ho jaata, isliye ab wo **fold** hoti hain:

| Section | Pehle kya dikhta hai |
|---|---|
| Year by year figures | Aakhri 10 saal, purane "Show earlier" me |
| Timeline | Aakhri 3 saal khule, baaki band |
| Directors | Pehle 4, baaki "Show more" me |
| Data problems | Pehli 8 |

**Nayi `index.html` replace karo**, phir `long-company.json` daal kar phone view me dekho:

- Chart me points ghane to nahi lag rahe?
- Lambe naam ya lists side me kat to nahi rahe?

**Ek seema:** 60 saal wale chart me mobile par ek-ek saal par tap karna mushkil hoga, exact figures neeche wali list se milenge. Lakhon entries wali file maine test nahi ki.

> File: [/mnt/user-data/outputs/index.html](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Findex.html)

> File: [/mnt/user-data/outputs/long-company.json](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Flong-company.json)

## User:

> 12/30/2026 15:28:16

badi file pr ye graph or page m bhi problem aa rhi h ek baar tum apply krke check kro or problems identify kro

## Assistant:

> 12/30/2026 15:28:46

Is baar asli browser me khol kar, screenshot le kar dekhta hoon.

> Laying out the chart for phone width and date ranges.
>
> - Load long file in a real browser and screenshot
> - Check desktop chart
> - Check phone layout
> - Check full desktop page
> - Laying out the chart for phone width and date ranges.
> - **Done**

Dikkatein mil gayi, ab theek karke dobara screenshot leta hoon.

> Ran command, viewed file, presented file
>
> - Fix chart problems and re-screenshot
> - Verify phone chart
> - Presenting file(s)...
> - **Done**

Aap sahi the, bade data par graph me dikkatein thi. Maine long file ko asli browser me laptop (1440px) aur phone (390px) width par khola:

| Problem | Ab |
|---|---|
| 60 saal ke dots ek doosre par chadh kar moti patti ban rahe the | 20 se zyada saal hon to sirf line |
| Hover areas overlap the, isliye **galat saal ke figures** dikh sakte the | Har area ek saal jitna |
| Axis par 0, 2, 3, 5, 7 jaise **galat round** numbers | Sahi values |
| "65-66" se pata nahi chalta kaunsi sadi | 1965, 1977 jaise poore saal |
| Phone par chart ke akshar bahut chhote | Padhne layak |

Dono width par page side me nahi kat raha aur koi JavaScript error nahi aaya. Phone par chart dobara screenshot me theek dikha.

**Ek seema abhi bhi hai:** 60 saal me phone par ungli se exact saal chunna mushkil hai. Iske liye neeche "Year by year figures" list hai.

Galat round numbers wali dikkat **aapke asli data par bhi** ho sakti thi, isliye ye achha video example hai: "bade data se test kiya to chart ki galti pakdi."

**Nayi `index.html` replace karo** aur `filings.json` wala page bhi ek baar dekh lo. Phir GitHub par daalte hain, kyunki deadline 1 January raat ki hai.

> File: [/mnt/user-data/outputs/index.html](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Findex.html)

## User:

> 12/30/2026 15:33:49

```text
A company’s story
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Friday, 1 January at 11:59 pm India time.

The task: tell a company’s story
Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

Show what happened to the company, year by year
Show how revenue and profit changed
Find the problems hidden in the data, and tell the reader how you handled them
Make it work as well on a phone as on a laptop
[Download the filings (JSON)](https://careers.filesure.in/public/data/filings.json)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We know every problem we put in the data. We’ll check which ones you found.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
```

ok ab kya project bn gya h pura complete?

## Assistant:

> 12/30/2026 15:33:57

> Checking the ID sequence for missed records.
>
> - Checking the ID sequence for missed records.
> - **Done**

**Nahi, abhi poora nahi hua.** Page chal raha hai, par submit karne layak hone me kuch kaam baaki hai.

**Ho gaya**
- Data cleaning aur problems pakadna
- Revenue/profit chart, saal-wise timeline, directors, data problems
- File upload/paste, aur khaali, galat aur lambe input ka handling

**Page me kami (main theek karunga)**
- Task ka naam "company ki story" hai, par redesign me upar wali **seedhi bhasha ki kahani** chhoot gayi. Ye sabse badi kami hai.
- 2016-17 poora saal nahi tha (company July 2016 me bani), ye page par likha nahi hai.
- `S1190` ke ID se lagta hai ki loan repayment ki date galat type hui hai. Page ise "ho sakta hai" ke roop me nahi batata.
- Upload wala box abhi saada dikhta hai.
- Asli data ko latest code ke saath phone width par dobara check karna hai.
- GitHub ke liye `README` nahi bana.

**Aapka kaam**
1. GitHub par public repo banakar saari files daalna
2. GitHub Pages se live link banana aur incognito me check karna
3. Ye chat extension se `.md` export karke `ai-chats` folder me daalna, aur share link bhi lena. Aur kisi AI se is project par baat ki ho (jaise wo dashboard image), to **wo chat bhi**.
4. Camera on karke 5-10 min ki video, bina script
5. **1 January, 11:59 pm** se pehle "Send your work" tab se bhejna

Chats aur video ke bina project **review hi nahi hoga**.

**"haan"** likho to pehle page ki kamiyan theek karta hoon, phir GitHub par ek-ek step saath me karenge.

## User:

> 12/30/2026 15:35:18

haan

## Assistant:

> 12/30/2026 15:35:59

> Checking the company's revenue and loss history.
>
> - Checking the company's revenue and loss history.
> - **Done**

Kahani, adhoore pehle saal ka note, loan date ka ishara, upload box aur README jod raha hoon, phir asli data ko phone par check karunga.

> Checking how the timeline covers each year.
>
> - Add story, hint, upload styling, README and screenshot
> - Check real data on phone
> - Checking how the timeline covers each year.
> - **Done**

Screenshot me do galtiyan dikhi: "Recent filings" me 2019 wali purani filing sabse upar aa rahi hai, aur timeline me incorporation wala saal band hai. Dono theek kar raha hoon.

> Preparing the final summary and GitHub steps.
>
> - Fix recent filings and timeline, re-screenshot
> - Verify recent filings on phone
> - Preparing the final summary and GitHub steps.
> - Presenting file(s)...
> - **Done**

Page ki kamiyan theek ho gayi. Sab files dobara download karo, khaaskar `index.html` aur `clean.js`.

- Upar **"The story in brief"** me seedhi kahani, jisme 2016-17 ko part year likha hai
- `S1190` par ishara ki date galat type hui ho sakti hai
- Upload box "Try another company" ke andar band
- `README.md` ban gaya
- Screenshot me mili do galtiyan theek: "Recent filings" me purani filing sabse upar thi, aur timeline me incorporation band tha

## Ab GitHub (Step 1)

1. github.com par upar **+** → **New repository**
2. Naam: `company-story`, **Public** chuno, **Create repository** dabao
3. **uploading an existing file** link dabao
4. Saari files drag karo, saath me task wali `filings.json` bhi
5. **Commit changes** dabao

## Live link (Step 2)

1. Repo me **Settings → Pages**
2. Source: **Deploy from a branch**, Branch: **main**, folder **/(root)**, **Save**
3. 1-2 minute baad wahi link dikhega. Use **incognito aur apne phone** par kholo

Ho jaye to **live link bhejo**, ya jahan atko wahan ka screenshot. Uske baad `ai-chats` folder aur video.

> File: [/mnt/user-data/outputs/index.html](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Findex.html)

> File: [/mnt/user-data/outputs/clean.js](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Fclean.js)

> File: [/mnt/user-data/outputs/README.md](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2FREADME.md)

> File: [/mnt/user-data/outputs/sample.js](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Fsample.js)

> File: [/mnt/user-data/outputs/test-company.json](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Ftest-company.json)

> File: [/mnt/user-data/outputs/clean-company.json](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Fclean-company.json)

> File: [/mnt/user-data/outputs/long-company.json](https://claude.ai/api/organizations/8d98c7c0-a8e7-4afa-b658-fc1a4d90ee93/conversations/6a33330b-f0c8-3ae6-bad8-af9c08af5ead/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Flong-company.json)

## User:

> 12/30/2026 15:49:11

https://sharmanikhil1611.github.io/company-story/

## Assistant:

> 12/30/2026 15:49:25

Link khol kar check karta hoon.

> Fetched page
>
> - [Company story from filings (github.io)](https://sharmanikhil1611.github.io/company-story/)
> - **Done**

Page khul raha hai, par ye tool JavaScript nahi chalata. Isliye GitHub repo ki files nikaal kar browser me chalata hoon.

> Ran command
>
> - Download the public repo and run it in a browser
> - **Done**

**Badhai ho, aapka project live hai.** Maine aapke GitHub repo ki files download karke phone width par browser me chalayi:

- `index.html`, `clean.js` aur `sample.js` **latest wali hi hain**
- Kahani, cards aur asli data sahi aaya, koi JavaScript error nahi
- Page side me nahi kat raha

Live link par maine sirf page khulta dekha hai, poora chalta hua nahi. Isliye **apne phone par incognito me** ek baar khol kar chart, menu aur "Try another company" check karo.

## Ab do kaam baaki hain

**1. `ai-chats` folder (abhi repo me nahi hai)**
- Chrome Web Store se koi chat export extension lagao (search: "Claude chat exporter markdown")
- Ye poori chat `.md` me save karo aur **kholkar check karo** ki aapke messages poore hain
- Repo me **Add file → Upload files**, apne computer par `ai-chats` naam ka folder banakar usme file rakho aur **poora folder drag karo**
- Claude ka **Share** link bhi copy kar lo
- Jis AI se dashboard image banwayi thi, **wo chat bhi** isi tarah daalo

Chat export **sabse aakhir me** karo, taaki aage ki baatein bhi usme aa jayein. Chat me koi password ya private cheez ho to dhyan rakhna, kyunki repo public hai.

**2. Video (5-10 min, camera on)**

Bas ye points kaagaz par rakho, script mat likhna:

1. Page kholo aur owner ki tarah dikhao
2. Ek example: 2023-24 ka 8.91 "lakhs" → code ne pakda → page par "please verify"
3. Faisle: revised wale numbers liye, gayab saal khaali chhoda
4. AI ki galti: dashboard image ka chart asli data se match nahi karta tha
5. Doosri galti: bade data par chart me round numbers galat the
6. Ek seema: pehle ya aakhri saal ka unit galat ho to code nahi pakdega

Chaho to **"practice"** likho, main interviewer ban kar ek-ek sawaal poochunga, taaki live round me atko nahi.

## User:

> 12/30/2026 15:56:49

abhi batao ki chats kese lu smjh nhi aya

## Assistant:

> 12/30/2026 15:56:53

Aise karo, **laptop ke Chrome** me:

**A. Extension lagao**
1. Google par **Chrome Web Store** kholo
2. Search: `Claude chat export markdown`
3. Koi achhi rating aur zyada users wala extension chuno, **Add to Chrome** dabao. Permissions padh lo, kyunki wo aapki chat padhega

**B. Chat save karo**

4. claude.ai par **ye wali chat** kholo (pehle se khuli ho to page refresh karo)
5. Upar puzzle 🧩 icon dabao, phir apna extension
6. Format **Markdown** chuno aur **Export / Download** dabao
7. `.md` file Downloads folder me aa jayegi

**C. Check karo**

8. File ko Notepad (Mac par TextEdit) me kholo
9. Dekho ki **sabse pehla message** ("ye ek project mila h...") aur aakhri wala, dono hain

**D. GitHub par daalo**

10. Computer par naya folder banao, naam `ai-chats`, aur `.md` file usme rakho
11. GitHub repo → **Add file → Upload files**
12. **Poora folder** drag karke box me chhodo, phir **Commit changes**

**E. Share link**

13. Chat me upar **Share** dabao, link copy karke submit karte waqt daalo

Jis AI se **dashboard image** banwayi thi, us chat ke liye bhi yahi karo. Extension sirf Claude ka ho to wahan ke liye alag exporter lagana padega.

Kisi step par atko to **screenshot bhejo**.

Powered by Claude Exporter (https://www.ai-chat-exporter.net)
