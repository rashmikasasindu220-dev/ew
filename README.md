# Earn Hub වෙබ් අඩවිය

මෙය XAMPP නොමැතිව, backend server එකක් නොමැතිව, double-click කර විවෘත කළ හැකි static demo වෙබ් අඩවියකි.

## ඇතුළත් ගොනු

- `index.html` — පාරිභෝගික / customer වෙබ් අඩවිය
- `admin.html` — වෙනම පාලක / admin panel පිටුව
- `styles.css` — සියලුම design styles
- `script.js` — login, register, video request, WhatsApp, admin approval, chatbot සහ localStorage demo logic
- `README.md` — මෙම උපදෙස් ගොනුව

## විවෘත කරන ආකාරය

1. ZIP file එක extract කරන්න.
2. `earn-hub-website` folder එක විවෘත කරන්න.
3. `index.html` file එක double-click කරන්න.
4. වෙබ් අඩවිය browser එකේ open වේ.
5. Admin panel එකට යාමට navigation bar එකේ `Admin Panel` click කරන්න හෝ `admin.html` file එක double-click කරන්න.

## Admin login demo details

```text
Email: admin@earnhub.lk
Code: 1234
```

මෙය demo login එකක් පමණි. Real paid website එකකට මෙවැනි login ක්‍රමයක් ආරක්ෂිත නොවේ.

## Customer flow එක

1. User `Register` form එකෙන් ගිණුමක් සාදයි.
2. User `Videos` section එකෙන් එක් වීඩියෝවක් තෝරයි.
3. `Request Access` button එක click කරයි.
4. WhatsApp message එක auto-generate වේ.
5. User WhatsApp message එක යවයි.
6. Request එක localStorage තුළ `Pending` ලෙස save වේ.
7. Admin `admin.html` page එකෙන් request එක බලයි.
8. Admin payment / confirmation manually check කරයි.
9. Admin `Approve` click කළාම එම user ට එම selected video එක පමණක් unlock වේ.
10. Admin `Reject` click කළාම access unlock නොවේ.

## Admin panel එකෙන් කළ හැකි දේ

- Total members බලන්න
- Total videos බලන්න
- Pending requests බලන්න
- Approved requests බලන්න
- Approved value placeholder බලන්න
- Video access request approve කරන්න
- Video access request reject කරන්න
- Customer සමඟ WhatsApp message එකක් open කරන්න
- නව video lesson එකක් add කරන්න
- Video lesson එකක් delete කරන්න

## WhatsApp number එක වෙනස් කරන ආකාරය

`script.js` file එක open කරන්න.

මෙම line එක සොයන්න:

```js
const WHATSAPP_NUMBER = "94762041031";
```

අංකය Sri Lanka international format එකෙන් දමන්න. උදාහරණයක් ලෙස `0762041031` නම්:

```js
const WHATSAPP_NUMBER = "94762041031";
```

`0` අයින් කර `94` යොදා ලියන්න.

## Course / video නම් වෙනස් කරන ආකාරය

`script.js` file එක තුළ `defaultVideos` list එක සොයන්න. එහි `title`, `description`, `price`, `level`, `duration` values edit කරන්න.

Admin panel එකෙන්ද new video add කළ හැකිය. Browser localStorage clear කළොත් admin panel එකෙන් add කළ video data නැති විය හැකිය.

## GitHub Pages publish කරන ආකාරය

1. GitHub account එකට login වෙන්න.
2. New repository එකක් සාදන්න.
3. `index.html`, `admin.html`, `styles.css`, `script.js`, `README.md` files upload කරන්න.
4. Repository Settings වෙත යන්න.
5. Pages section එක open කරන්න.
6. Source ලෙස main branch / root folder select කරන්න.
7. Save කරන්න.
8. GitHub Pages link එක open කර website එක බලන්න.

## වැදගත් ආරක්ෂක සටහන

මෙය static demo website එකකි. Real paid-video platform එකක් ලෙස publish කරเงินจริง ගෙවීම්, private videos, real users, passwords, income reports හෝ sensitive data handle කිරීමට මෙය ප්‍රමාණවත් නැත.

Real system එකකට අවශ්‍ය දේ:

- Secure backend system
- Real database
- Password hashing
- Admin authentication
- Protected video hosting
- Payment proof upload / verification
- Secure member access control
- Server-side approval system
- Privacy policy සහ terms

මෙම version එක client presentation, GitHub Pages demo, UI/UX preview, local testing සහ business idea demonstration සඳහා සුදුසුය.
