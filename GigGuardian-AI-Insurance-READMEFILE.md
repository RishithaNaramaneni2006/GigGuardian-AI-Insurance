Problem Statement: AI-Powered Insurance for India’s Gig Economy



Inspiration: I've been watching delivery partners in my area for a while now. You see them on their scooters, rain or shine, delivering food at 2 AM, working through 45°C heatwaves. One day I asked a Swiggy delivery guy how he manages when it's too hot to work. He said something that stuck with me: "If I don't work, I don't eat. So I work."



That hit hard. These people are the backbone of India's digital economy - 14.3 million of them. And when weather goes bad, they lose 20-30% of their earnings. No one covers that loss. No safety net. Nothing.



I thought about how insurance usually works - you file claims, wait weeks, maybe get money. But for a delivery partner who lost a day's wage because of a heatwave, waiting weeks isn't helpful. What if it could be automatic? What if the insurance just... pays when the temperature crosses a certain point? That's where the idea for GigGuardian AI came from.



\-------------------------------------------------------------------------------------------------------------



What it does: GigGuardian AI is basically insurance that watches the weather for you. Here's how it works:



The basic flow:



You sign up (takes about 2 minutes)



Pick a plan - there's one for ₹299, ₹499, or ₹699 a week



The system watches the weather in your city



If it gets too hot (35°C, 40°C, or 45°C) or rains too much (>50mm) or air gets really bad (AQI >200), it automatically creates a claim



You get money in your bank account or UPI within hours



The plans:



Basic Shield (₹299/week) - Covers ₹5000, pays 100% of what you lost



Safe Rider (₹499/week) - Covers ₹8000, pays 150% of what you lost, money in 24 hours



Premium Protect (₹699/week) - Covers ₹12000, pays 200% of what you lost, money instantly



Other stuff it does:



Tells you your risk level based on where you work and current weather



Has fraud detection (checks if claim location matches your work area, looks for duplicate claims)



Shows you analytics - which weather causes most claims, which areas have more claims



Emergency SOS button that shares your location if something happens



\--------------------------------------------------------------------------------------------------------------



How we built it: I used React for the frontend because I wanted it to feel fast and smooth. All the weather data comes from OpenWeatherMap API - I picked it because it gives temperature, rainfall, AQI, wind speed, everything in one place.



The parts:



Login/Signup - has password strength checker because I didn't want people using weak passwords



Onboarding - 4 steps: personal info, work details (which platform, city, area), banking details, and done



Risk Assessment - calculates a score based on your city, platform, and current weather



Policy Management - three cards showing the plans, with a popup when you select one



Claims - checks weather thresholds and creates claims automatically



Fraud Detection - looks for location mismatches, duplicate claims, patterns that look suspicious



Analytics - charts showing claim trends, which weather causes most trouble, which cities have more claims



Earnings Calculator - shows you exactly how much you'd save with each plan



Weather Forecast - 7-day forecast with predicted earnings



SOS - big red button that alerts emergency contacts with your location



Profile - dropdown with profile, settings, notifications, help



Everything is in the src/components folder. Each feature is its own file so it's easy to manage.



\--------------------------------------------------------------------------------------------------------------



Challenges we ran into: The temperature thing. I initially set 35°C as the trigger for claims. Then I remembered - in India, 35°C is normal. People work in that all the time. So I had to rethink: 35°C is "hot" (₹300), 40°C is "very hot" (₹500), 45°C+ is "extreme heatwave" (₹800). Made more sense.



UPI formats. I didn't know UPI IDs have specific patterns. Google Pay uses @okhdfcbank, PhonePe uses @ybl, Paytm uses @paytm. So I had to build validation that checks these patterns and auto-suggests the correct format. Also added clickable examples so users can just tap and use.



Fraud detection balance. Too sensitive and it flags real claims. Too loose and fraud gets through. Ended up adding confidence scores - 92% for high risk alerts, 78% for medium, 45% for low. Also added suggested actions so the person reviewing knows what to do.



The invisible character bug. While copying code from somewhere, I got these weird invisible characters at the start of files. Took me a while to figure out it was BOM (Byte Order Mark). Had to recreate files with UTF-8 without BOM.



Making it work on phones. The dashboard has a lot of tabs and cards. On mobile, everything needed to stack differently. Spent a lot of time on media queries.


API key activation. OpenWeatherMap took 2-3 hours to activate my API key. In the meantime, I added mock data so the demo still worked.



\--------------------------------------------------------------------------------------------------------------



Accomplishments that we're proud of: The whole thing actually works end to end - sign up, get risk score, pick plan, wait for weather to hit threshold, claim triggers, money shows up



50+ Indian cities covered, including smaller ones like Vijayawada, Guntur, Visakhapatnam



Weather shows real data - temperature, rainfall, AQI, humidity, wind speed, all live



The fraud detection feels real - it flags location mismatches with confidence scores, shows suggested actions



The UI looks decent - gradients, animations, the logo has a pulsing glow effect



11 tabs, all functional, all responsive



The payout modal actually asks for bank details or UPI and generates a transaction ID



The emergency SOS has a countdown timer before it actually triggers, gives you a chance to cancel



The earnings calculator shows side by side comparison with and without insurance



\--------------------------------------------------------------------------------------------------------------



What we learned: Parametric insurance is actually pretty simple. Instead of waiting for people to file claims, you just set triggers and pay when triggers hit. No paperwork, no waiting.



Indian weather is different. 35°C is nothing here. The thresholds need to be higher - 35°C for "hot", 40°C for "very hot", 45°C+ for "extreme". Also, summer (March-May) and monsoon (June-September) affect gig workers differently.



UPI is not just one thing. Each app has its own handle format. Google Pay uses @okhdfcbank, PhonePe uses @ybl, Paytm uses @paytm. Had to learn all of them.



React state management gets complex when you have real-time updates. Weather updates, claim triggers, fraud alerts - all need to update UI without breaking anything. useCallback and useEffect became my best friends.



Fraud detection is harder than I thought. Deciding what's fraud and what's real is tricky. Confidence scores help, but you still need human review for edge cases.



What's next:

Phase 2: Real payments

Integrate Razorpay or Cashfree so actual money moves. Right now it's mock.



Phase 3: Mobile app

Delivery partners use phones, not laptops. A React Native app would make more sense.



Phase 4: WhatsApp bot

Most gig workers are on WhatsApp. A bot that sends weather alerts and claim confirmations would be useful.



Phase 5: Machine learning

Use historical weather data to predict risk. Tell workers "next week looks risky, consider upgrading plan."



Phase 6: Aadhar integration

KYC is a pain. Aadhar API would make onboarding faster.



Phase 7: More cities

Cover all 700+ districts in India. Right now it's 50 major cities.



Phase 8: Platform integration

Connect directly to Zomato, Swiggy, Zepto APIs. Get real data on deliveries instead of relying on user input.



Installation:

bash

git clone https://github.com/yourusername/gg-ai.git

cd gg-ai

npm install

npm start

Create a .env file:



text

REACT\_APP\_OPENWEATHER\_API\_KEY=your\_api\_key\_here

Try it out:

Login: Use any email/password (demo mode)



Test UPI IDs: 9876543210@okhdfcbank (Google Pay), 9876543210@ybl (PhonePe), 9876543210@paytm (Paytm)



Test IFSC: SBIN0001234, HDFC0005678, ICIC0009012



Team

Built by \[Your Name]



Thanks

Guidewire DEVTrails 2026 for the problem statement



OpenWeatherMap for the API



The delivery partners who inspired this



GigGuardian AI - Protecting the people who deliver our food. 



This response is AI-generated, for reference only.



\--------------------------------------------------------------------------------------------------------------


What's next: Phase 2: Real payments

Integrate Razorpay or Cashfree so actual money moves. Right now it's mock.



Phase 3: Mobile app

Delivery partners use phones, not laptops. A React Native app would make more sense.



Phase 4: WhatsApp bot

Most gig workers are on WhatsApp. A bot that sends weather alerts and claim confirmations would be useful.



Phase 5: Machine learning

Use historical weather data to predict risk. Tell workers "next week looks risky, consider upgrading plan."



Phase 6: Aadhar integration

KYC is a pain. Aadhar API would make onboarding faster.



Phase 7: More cities

Cover all 700+ districts in India. Right now it's 50 major cities.



Phase 8: Platform integration
Connect directly to Zomato, Swiggy, Zepto APIs. Get real data on deliveries instead of relying on user input.



\--------------------------------------------------------------------------------------------------------------



Installation: 



Step-1: Fix the Repository URL

https://github.com/RishithaNaramaneni2006/GigGuardian-AI-Insurance



Step 2: Create the Repository on GitHub

Go to GitHub and log in to your account



Click the "+" icon in the top-right corner → "New repository"



Enter these details:



Repository name: GigGuardian-AI-Insurance



Description: "AI-Powered Parametric Insurance for India's Gig Economy - Guidewire DEVTrails 2026"



Visibility: Public (recommended for hackathon submissions)



Do NOT initialize with README (since you already have one)



Click "Create repository"



Step 3: Push Your Code to GitHub

Open your terminal/command prompt and run these commands:

\# Navigate to your project folder

cd C:\\Users\\HP\\Desktop\\Guidewire\_Project\\frontend



\# Initialize git (if not already done)

git init



\# Add all your files

git add .



\# Create your first commit

git commit -m "Initial commit: GigGuardian AI - AI-Powered Parametric Insurance for India's Gig Economy"



\# Add the remote repository (use your actual username)

git remote add origin https://github.com/RishithaNaramaneni2006/GigGuardian-AI-Insurance.git



\# Push to GitHub

git branch -M main

git push -u origin main



Step 4: Your Repository Will Be Available At

https://github.com/RishithaNaramaneni2006/GigGuardian-AI-Insurance



Once your code is pushed, others can clone it using:

git clone https://github.com/RishithaNaramaneni2006/GigGuardian-AI-Insurance.git

cd GigGuardian-AI-Insurance

npm install

npm start



If You Already Created the Repository with a Different Name

https://github.com/RishithaNaramaneni2006?tab=repositories

If the repository exists under a different name, use that name instead in the commands above.





What to Push:

Make sure you're pushing the correct folder structure. Your frontend folder should contain:



src/ (all your components)



public/



package.json



README.md etc.





Step 1: Create a .env file in your project root

cd C:\\Users\\HP\\Desktop\\Guidewire\_Project\\frontend

notepad .env



dd this to the file:

REACT\_APP\_OPENWEATHER\_API\_KEY=1b13c7d845233656974bfa327b98c4b5



Step 2: Update your weatherService.js

Change your weatherService.js to read the API key from environment variables:

// Weather API Service

const API\_KEY = process.env.REACT\_APP\_OPENWEATHER\_API\_KEY;

const BASE\_URL = 'https://api.openweathermap.org/data/2.5';



// Rest of your code remains the same...

Step 3: Create .gitignore file

notepad .gitignore



Add these lines:

node\_modules/

build/

.env

.env.local

.DS\_Store

\*.log

Save and close.



Step 4: Remove API key from your code

If you have the API key hardcoded in any files (like weatherService.js), remove it and use the environment variable method above.



Step 5: Add .env.example for reference



Create a sample file so others know what environment variables to set:

notepad .env.example



\# OpenWeatherMap API Key

\# Get your free API key from: https://openweathermap.org/api

REACT\_APP\_OPENWEATHER\_API\_KEY=your\_api\_key\_here



Your Updated .gitignore Should Include:

\# Dependencies

node\_modules/



\# Build output

build/

dist/



\# Environment variables

.env

.env.local

.env.production.local

.env.development.local



\# IDE

.vscode/

.idea/



\# OS

.DS\_Store

Thumbs.db



\# Logs

\*.log

npm-debug.log\*



Now Push to GitHub (Safely):

\# Check what files will be pushed (make sure .env is NOT listed)

git status



\# Add all files (your API key won't be included)

git add .

git commit -m "Initial commit: GigGuardian AI - Guidewire DEVTrails 2026"



\# Push to GitHub

git push origin main



Update Your README:



Add a note about environment variables:

\## 🔧 Environment Variables



Create a `.env` file in the root directory:



```env

REACT\_APP\_OPENWEATHER\_API\_KEY=your\_api\_key\_here





Get your free API key from OpenWeatherMap





\---



\## 🔑 Your API Key is Safe Now



After these steps:

\- ✅ Your API key is hidden from GitHub

\- ✅ Other developers can use your code by adding their own API key

\- ✅ Your key stays private and secure



Your repository is now safe to share publicly! 🚀





