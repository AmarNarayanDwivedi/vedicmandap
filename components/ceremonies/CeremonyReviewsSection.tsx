"use client";

import React from "react";
import { PaginatedReviewGrid } from "@/components/reviews/PaginatedReviewGrid";

export interface CeremonyReviewItem {
  id: string;
  familyName: string;
  city: string;
  ceremonyType: string;
  title: string;
  quote: string;
  date: string;
  rating: number;
  language: "English" | "Marathi" | "Hindi" | "Bilingual" | "Kannada";
  verified: false;
}

const REVIEWS_BY_SLUG: Record<string, CeremonyReviewItem[]> = {
  "wedding-ceremony": [
    {
      id: "vivah-1",
      familyName: "Sneha & Aditya Deshpande",
      city: "Kothrud, Pune",
      ceremonyType: "Maharashtrian Vivah Sanskar",
      title: "Antarpat and Saptapadi explained for both families",
      quote:
        "Guruji arrived at 7:45 AM before our morning Muhurat and explained every Mangalashtaka and Saptapadi vow in Marathi and English so younger cousins stayed attentive.",
      date: "Feb 2026",
      rating: 5,
      language: "Bilingual",
      verified: false,
    },
    {
      id: "vivah-2",
      familyName: "Raghav & Meera Agarwal",
      city: "Udaipur, Rajasthan",
      ceremonyType: "North Indian & Marwari Vivah",
      title: "Calm coordination on a 300-guest palace mandap",
      quote:
        "From Gathbandhan to Kanyadaan, Acharya Ji kept a large courtyard wedding on schedule without rushing a single Veda mantra or asking for extra dakshina.",
      date: "Nov 2025",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "vivah-3",
      familyName: "Nandini & Harshvardhan Mehta",
      city: "Juhu, Mumbai",
      ceremonyType: "Bilingual Inter-Tradition Vivah",
      title: "Smooth blend of South Indian and Gujarati customs",
      quote:
        "Combining Kashi Yatra with Hastamelap could have confused everyone, yet the printed Vivah Patrika booklet let both grandparents follow every step comfortably.",
      date: "Jan 2026",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "vivah-4",
      familyName: "प्राची व अभिजीत कुलकर्णी",
      city: "नौपाडा, ठाणे",
      ceremonyType: "Core Vedic Vivah",
      title: "स्पष्ट उच्चार आणि वेळेवर मुहूर्त",
      quote:
        "सकाळी साडेआठचा गोरज मुहूर्त होता. गुरुजींनी गौरीहर पूजनापासून सप्तपदीपर्यंत सर्व विधी अगदी शांतपणे आणि वेळेत पूर्ण केले.",
      date: "May 2026",
      rating: 5,
      language: "Marathi",
      verified: false,
    },
    {
      id: "vivah-5",
      familyName: "विवेक और अंजलि शर्मा",
      city: "वसंत कुंज, दिल्ली",
      ceremonyType: "Complete Wedding Suite",
      title: "बिना हड़बड़ी के पूरे सात फेरे संपन्न हुए",
      quote:
        "फोटोग्राफर और कैटरिंग की टाइमिंग के साथ आचार्य जी ने तालमेल बिठाया। मंत्रों का सरल हिंदी अर्थ बताने से दोनों परिवार बहुत प्रसन्न हुए।",
      date: "Dec 2025",
      rating: 5,
      language: "Hindi",
      verified: false,
    },
    {
      id: "vivah-6",
      familyName: "Vikram & Deepa Nair",
      city: "Indiranagar, Bengaluru",
      ceremonyType: "Vedic Vivah & Homa",
      title: "Clear instructions for an indoor hotel mandap",
      quote:
        "Our hotel ballroom had strict fire-sensor rules, so the team used minimal camphor and dry samidha as promised. Sound check ran 10 minutes late, though rituals stayed on time.",
      date: "Apr 2026",
      rating: 4,
      language: "English",
      verified: false,
    },
    {
      id: "vivah-7",
      familyName: "Kavita & Rohan Patwardhan",
      city: "Aundh, Pune",
      ceremonyType: "Wedding & Muhurat",
      title: "Turnkey samagri saved us last-minute market runs",
      quote:
        "Having all 40+ havan herbs, mango leaves, and pure cow ghee brought directly to the mandap took huge pressure off my parents the night before the wedding.",
      date: "Jul 2026",
      rating: 5,
      language: "Bilingual",
      verified: false,
    },
    {
      id: "vivah-8",
      familyName: "ಸಂದೀಪ್ ಮತ್ತು ಅನನ್ಯಾ ರಾವ್",
      city: "ಜಯನಗರ, ಬೆಂಗಳೂರು",
      ceremonyType: "Bilingual Vivah Sanskar",
      title: "ಸಪ್ತಪದಿ ಮತ್ತು ಲಾಜಾ ಹೋಮದ ಸುಂದರ ವಿವರಣೆ",
      quote:
        "ಮದುವೆಯ ಪ್ರತಿಯೊಂದು ಮಂತ್ರದ ಅರ್ಥವನ್ನು ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸರಳವಾಗಿ ವಿವರಿಸಿದ್ದರಿಂದ ಹಿರಿಯರು ಹಾಗೂ ಸ್ನೇಹಿತರು ಬಹಳ ಸಂತೋಷಪಟ್ಟರು.",
      date: "Mar 2026",
      rating: 5,
      language: "Kannada",
      verified: false,
    },
    {
      id: "vivah-9",
      familyName: "Siddharth & Tanvi Gokhale",
      city: "Lonavala, Maharashtra",
      ceremonyType: "Destination Resort Vivah",
      title: "Two-Acharya chanting carried across the lawn",
      quote:
        "Our resort lawn was breezy during the afternoon pheras, and having two Acharyas coordinate the havan and Mangalashtaka kept the ceremony grounded and audible.",
      date: "Oct 2026",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "vivah-10",
      familyName: "Nikhil & Shreya Kapoor",
      city: "Civil Lines, Jaipur",
      ceremonyType: "Wedding & Muhurat",
      title: "Helpful photographer cues during Jaimala and Kanyadaan",
      quote:
        "Acharya Ji paused briefly at key moments so our photographer could frame the Jaimala and Sindoor Daan without interrupting the chanting flow. Only the flower thali arrived slightly late.",
      date: "Sep 2026",
      rating: 4,
      language: "Hindi",
      verified: false,
    },
  ],
  "engagement-ceremony": [
    {
      id: "eng-1",
      familyName: "Tejas & Manasi Joshi",
      city: "Kothrud, Pune",
      ceremonyType: "Vagdan & Sakharpuda",
      title: "Sacred Lagna Patrika reading before ring exchange",
      quote:
        "Instead of rushing straight to photos, Guruji opened with Ganesh Pujan and a formal Vagdan Sankalpa. Both sets of grandparents felt truly honoured.",
      date: "Feb 2026",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "eng-2",
      familyName: "Krunal & Dhara Shah",
      city: "Vile Parle, Mumbai",
      ceremonyType: "Gujarati Gol-Dhana & Sagai",
      title: "Clear Gujarati-English guidance for both families",
      quote:
        "Acharya Ji reached 25 minutes early with every dry samagri packet labelled neatly. Explaining each Gol-Dhana blessing in English helped our younger relatives connect.",
      date: "Jan 2026",
      rating: 5,
      language: "Bilingual",
      verified: false,
    },
    {
      id: "eng-3",
      familyName: "स्नेहल व सौरभ मोरे",
      city: "बाणेर, पुणे",
      ceremonyType: "साखरपुडा व वाग्दान",
      title: "घरगुती साखरपुडा अगदी वेळेत पार पडला",
      quote:
        "आमच्या अपार्टमेंटमध्ये ४० पाहुण्यांसमोर साखरपुडा होता. गुरुजींनी गणेश पूजन, कुलदैवत स्मरण आणि अंगठी पूजन खूप छान समजावून सांगितले.",
      date: "May 2026",
      rating: 5,
      language: "Marathi",
      verified: false,
    },
    {
      id: "eng-4",
      familyName: "रोहित और पूजा वर्मा",
      city: "गुड़गांव, दिल्ली एनसीआर",
      ceremonyType: "रोका व तिलक विधि",
      title: "सरल हिंदी में संकल्प और शगुन विधि",
      quote:
        "होटल बैंक्वेट में शाम के कार्यक्रम से पहले डेढ़ घंटे की रोका और तिलक पूजा बहुत शांत रही। सभी मेहमानों ने मंत्रों का अर्थ समझा।",
      date: "Nov 2025",
      rating: 5,
      language: "Hindi",
      verified: false,
    },
    {
      id: "eng-5",
      familyName: "Abhishek & Shruti Kulkarni",
      city: "Nashik, Maharashtra",
      ceremonyType: "Complete Sagai",
      title: "Smooth coordination with our banquet MC",
      quote:
        "We had a 11:00 AM Muhurat followed by lunch. The Acharya wrapped the ring sanctification and elders' Ashirwad right on cue so catering stayed on schedule.",
      date: "Mar 2026",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "eng-6",
      familyName: "Harish & Kavya Shetty",
      city: "Malleshwaram, Bengaluru",
      ceremonyType: "Nishchayathartham & Sagai",
      title: "Thoughtful blending of Tulu and Maharashtrian customs",
      quote:
        "Our families follow slightly different engagement traditions. The pre-event call aligned both elders on coconut-betel exchange, though parking near the hall took 10 minutes.",
      date: "Jun 2026",
      rating: 4,
      language: "Kannada",
      verified: false,
    },
    {
      id: "eng-7",
      familyName: "Aniruddha & Rucha Bhave",
      city: "Pimple Saudagar, PCMC",
      ceremonyType: "Essential Vagdan",
      title: "Compact living-room setup with zero clutter",
      quote:
        "For an intimate 20-person home engagement, Guruji kept the chowki arrangement clean and guided us beforehand on exactly which flowers and sweets to pick up.",
      date: "Aug 2026",
      rating: 5,
      language: "Bilingual",
      verified: false,
    },
    {
      id: "eng-8",
      familyName: "Gaurav & Nidhi Malhotra",
      city: "South Extension, Delhi",
      ceremonyType: "Roka & Ring Sanctification",
      title: "Warm with elders and unhurried during Tilak",
      quote:
        "My grandmother wanted full Gotra chanting before the ring exchange, while younger guests preferred a crisp pace. Acharya Ji balanced both expectations effortlessly.",
      date: "Oct 2026",
      rating: 5,
      language: "Hindi",
      verified: false,
    },
    {
      id: "eng-9",
      familyName: "Pranav & Aditi Chitnis",
      city: "Koregaon Park, Pune",
      ceremonyType: "Complete Sagai",
      title: "Printed Lagna Patrika was a keepsake for parents",
      quote:
        "Having the engagement date, nakshatra, and both families' lineages read aloud from a traditional scroll gave the afternoon real warmth. Slightly warm terrace, well paced.",
      date: "Sep 2026",
      rating: 4,
      language: "English",
      verified: false,
    },
    {
      id: "eng-10",
      familyName: "Devika & Sameer Patki",
      city: "Dadar, Mumbai",
      ceremonyType: "Sakharpuda & Muhurat Check",
      title: "Helpful Muhurat check included with the booking",
      quote:
        "We booked two weeks ahead and got both the auspicious Sakharpuda time window and a clear Marathi samagri checklist on WhatsApp the very same evening.",
      date: "Jul 2026",
      rating: 5,
      language: "Marathi",
      verified: false,
    },
  ],
  "pre-wedding-poojas": [
    {
      id: "pre-1",
      familyName: "Madhav & Supriya Gokhale",
      city: "Baner, Pune",
      ceremonyType: "Ganesh Pujan, Mandap Ropan & Graha Shanti",
      title: "All three pre-wedding rites handled by one team",
      quote:
        "Having one Acharya team manage Ganesh Sthapana, Mandap Muhurat, and Graha Shanti removed all coordination stress the day before our wedding.",
      date: "Feb 2026",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "pre-2",
      familyName: "Rajesh & Sunita Malhotra",
      city: "Punjabi Bagh, Delhi",
      ceremonyType: "Haldi, Mata Ki Chowki & Devpujan",
      title: "Calm courtyard morning before the Sangeet",
      quote:
        "Organic turmeric, fresh mango leaves, and steady Vedic chanting turned our home lawn into a peaceful space before the evening Sangeet celebrations began.",
      date: "Nov 2025",
      rating: 5,
      language: "Hindi",
      verified: false,
    },
    {
      id: "pre-3",
      familyName: "अमोल व प्राजक्ता साठे",
      city: "शिवाजीनगर, पुणे",
      ceremonyType: "देवकार्य, गोंधळ व हळद",
      title: "कुलदैवत देवकार्य आणि हळदीचा सुंदर ताळमेळ",
      quote:
        "सकाळी देवकार्य आणि दुपारी हळदीचा कार्यक्रम होता. गुरुजींनी सर्व विधी पारंपरिक पद्धतीने आणि आमच्या आजी-आजोबांना सोयीस्कर वेळेत पूर्ण केले.",
      date: "May 2026",
      rating: 5,
      language: "Marathi",
      verified: false,
    },
    {
      id: "pre-4",
      familyName: "रवि और मेघा अग्रवाल",
      city: "सी-स्कीम, जयपुर",
      ceremonyType: "मायरा व गणेश स्थापना",
      title: "सभी रस्मों का समय से पहले पूरा विवरण मिला",
      quote:
        "शादी से दो दिन पहले घर में गणेश स्थापना और मंडप पूजा थी। आचार्य जी ने सामग्री की पूरी सूची पहले ही भेज दी थी।",
      date: "Dec 2025",
      rating: 5,
      language: "Hindi",
      verified: false,
    },
    {
      id: "pre-5",
      familyName: "Kiran & Pooja Deshmukh",
      city: "Thane West, Mumbai",
      ceremonyType: "Graha Shanti & Punyahavachan",
      title: "Low-smoke havan worked well in a 14th-floor flat",
      quote:
        "We worried about society smoke alarms during Graha Shanti, so Guruji set the brass kund by the balcony with dry samidha and A2 ghee. Zero alarm issues.",
      date: "Apr 2026",
      rating: 5,
      language: "Bilingual",
      verified: false,
    },
    {
      id: "pre-6",
      familyName: "Shashank & Neha Kamat",
      city: "Panjim, Goa",
      ceremonyType: "Mandap Muhurat & Devpujan",
      title: "Aligned smoothly with resort decor setup",
      quote:
        "Our decorator needed the mandap pillar consecrated by 9:30 AM. The Pandit completed Bhumi and Mandap Pujan right on time, though coconut supplies came late from town.",
      date: "Jan 2026",
      rating: 4,
      language: "English",
      verified: false,
    },
    {
      id: "pre-7",
      familyName: "ಅರವಿಂದ್ ಮತ್ತು ಶ್ವೇತಾ ಭಟ್",
      city: "ಮಲ್ಲೇಶ್ವರಂ, ಬೆಂಗಳೂರು",
      ceremonyType: "ನಾಂದಿ ಮತ್ತು ದೇವತಾ ಕಾರ್ಯ",
      title: "ನಾಂದಿ ಶ್ರಾದ್ಧ ಹಾಗೂ ಗಣಪತಿ ಪೂಜೆಯ ಸ್ಪಷ್ಟ ವಿಧಾನ",
      quote:
        "ಮದುವೆಯ ಮುನ್ನ ದಿನದ ನಾಂದಿ ಪೂಜೆಯನ್ನು ಶಾಸ್ತ್ರೋಕ್ತವಾಗಿ ನೆರವೇರಿಸಿ ಪ್ರತಿಯೊಂದು ಹಂತವನ್ನು ಕುಟುಂಬದವರಿಗೆ ಕನ್ನಡದಲ್ಲಿ ವಿವರಿಸಿದರು.",
      date: "Mar 2026",
      rating: 5,
      language: "Kannada",
      verified: false,
    },
    {
      id: "pre-8",
      familyName: "Sandeep & Pallavi Kale",
      city: "Wakad, PCMC",
      ceremonyType: "Haldi & Chooda Sanctification",
      title: "Respectful pacing for elderly grandparents",
      quote:
        "Both grandmothers sat comfortably on chairs while Guruji brought the Kalash and turmeric bowl to them for blessings instead of making anyone stand for long.",
      date: "Aug 2026",
      rating: 5,
      language: "Marathi",
      verified: false,
    },
    {
      id: "pre-9",
      familyName: "Varun & Rhea Chopra",
      city: "Bandra, Mumbai",
      ceremonyType: "Chooda, Kalire & Shanti Homa",
      title: "Crisp morning ritual before afternoon brunch",
      quote:
        "We wanted the Chooda sanctification to feel grounded rather than rushed before guests arrived for brunch. Acharya Ji kept it warm and finished in 75 minutes.",
      date: "Oct 2026",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "pre-10",
      familyName: "Omkar & Snehalata Patil",
      city: "Kolhapur, Maharashtra",
      ceremonyType: "Kuldevta Devpujan & Halad",
      title: "Authentic Kolhapuri Devkarya traditions respected",
      quote:
        "Our family follows specific Ambabai Devkarya steps before Halad. Guruji checked our elder uncle's notes beforehand; only the afternoon heat delayed seating slightly.",
      date: "Sep 2026",
      rating: 4,
      language: "Bilingual",
      verified: false,
    },
  ],
  "muhurat-and-kundali-matching": [
    {
      id: "muh-1",
      familyName: "Aditya & Rohini Chitale",
      city: "Pune & Bengaluru",
      ceremonyType: "Janma Kundali & Shubh Lagna Selection",
      title: "Manual Panchang check beyond app scores",
      quote:
        "Instead of a generic software printout, we got a clear analysis comparing three auspicious Lagna windows with honest notes on Ashtakoot and Navamsa strength.",
      date: "Feb 2026",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "muh-2",
      familyName: "Rajesh & Vandana Kapoor",
      city: "Jaipur, Rajasthan",
      ceremonyType: "Destination Wedding Muhurat Consultation",
      title: "Aligned palace venue availability with Abhijit Lagna",
      quote:
        "The video call with the senior Jyotishi helped us pick two solid winter dates that matched both our Jaipur heritage hotel availability and Panchang shuddhi.",
      date: "Nov 2025",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "muh-3",
      familyName: "सौरभ व पल्लवी जोशी",
      city: "डेक्कन, पुणे",
      ceremonyType: "मंगळ व नाडी दोष विचार",
      title: "ऑनलाईन अ‍ॅपची भीती शांतपणे दूर केली",
      quote:
        "वेबसाईटवर नाडी दोष पाहून दोन्ही घरचे घाबरले होते. गुरुजींनी नवमांश कुंडली तपासून शास्त्रीय अपवाद समजावले आणि स्पष्ट मराठी अहवाल दिला.",
      date: "May 2026",
      rating: 5,
      language: "Marathi",
      verified: false,
    },
    {
      id: "muh-4",
      familyName: "अंकित और श्रेया गुप्ता",
      city: "नोएडा, दिल्ली एनसीआर",
      ceremonyType: "विवाह मुहूर्त व लग्न पत्रिका",
      title: "२४ घंटे में सगाई और शादी के ५ शुभ मुहूर्त मिले",
      quote:
        "हमें बैंक्वेट बुक करने से पहले पक्की तारीखें चाहिए थीं। आचार्य जी ने पांच शुभ लग्न और गोधूलि बेला की पूरी पीडीएफ समय पर भेज दी।",
      date: "Jan 2026",
      rating: 5,
      language: "Hindi",
      verified: false,
    },
    {
      id: "muh-5",
      familyName: "Siddharth & Maya Menon",
      city: "Powai, Mumbai",
      ceremonyType: "Premium Lagna Patrika",
      title: "Helpful multi-timezone call for US and Mumbai parents",
      quote:
        "My fiance's parents joined from Chicago while mine sat in Powai. The Jyotishi adjusted the Panchang to our Mumbai wedding venue and answered every question patiently.",
      date: "Apr 2026",
      rating: 5,
      language: "Bilingual",
      verified: false,
    },
    {
      id: "muh-6",
      familyName: "ಪ್ರವೀಣ್ ಮತ್ತು ದಿವ್ಯಾ ಕುಲಕರ್ಣಿ",
      city: "ಇಂದಿರಾನಗರ, ಬೆಂಗಳೂರು",
      ceremonyType: "ಅಷ್ಟಕೂಟ ಗುಣ ಮಿಲನ",
      title: "ಗುಣ ಮಿಲನ ಮತ್ತು ದಶಾ ಫಲಗಳ ಸ್ಪಷ್ಟ ಮಾಹಿತಿ",
      quote:
        "ಕೇವಲ ಅಂಕಗಳನ್ನು ನೋಡದೆ ನವಮಾಂಶ ಮತ್ತು ದಶಾ ಹೊಂದಾಣಿಕೆಯನ್ನು ಕನ್ನಡದಲ್ಲಿ ಸರಳವಾಗಿ ವಿವರಿಸಿದ್ದರಿಂದ ನಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ಸಂಪೂರ್ಣ ನಂಬಿಕೆ ಬಂತು.",
      date: "Mar 2026",
      rating: 5,
      language: "Kannada",
      verified: false,
    },
    {
      id: "muh-7",
      familyName: "Nitin & Radhika Bhosale",
      city: "Nashik, Maharashtra",
      ceremonyType: "Engagement & Vivah Muhurat",
      title: "Practical backup dates saved our venue deposit",
      quote:
        "Our first preferred date clashed with a family travel constraint. Having four ranked backup Muhurats in the PDF let us switch halls smoothly; PDF took an extra evening.",
      date: "Jul 2026",
      rating: 4,
      language: "Bilingual",
      verified: false,
    },
    {
      id: "muh-8",
      familyName: "Kunal & Ishita Bansal",
      city: "Udaipur, Rajasthan",
      ceremonyType: "Standard Kundali & Muhurat",
      title: "Covered Haldi, Sangeet, and Griha Pravesh windows too",
      quote:
        "Getting one unified timeline for Sagai, Haldi, Vivah Lagna, and post-wedding Griha Pravesh helped our wedding planner lock every vendor slot cleanly.",
      date: "Sep 2026",
      rating: 5,
      language: "Hindi",
      verified: false,
    },
    {
      id: "muh-9",
      familyName: "Rohan & Ashwini Phadke",
      city: "Kalyani Nagar, Pune",
      ceremonyType: "Basic Gun Milan",
      title: "Quick 20-minute call cleared doubts before meeting",
      quote:
        "We booked the basic horoscope check before our families met for the first time. Concise, respectful, and free of scare tactics or upselling.",
      date: "Aug 2026",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "muh-10",
      familyName: "Manish & Swati Tiwari",
      city: "Varanasi, Uttar Pradesh",
      ceremonyType: "Dosha Parihar Consultation",
      title: "Simple Shastric remedy rather than costly rituals",
      quote:
        "There was a mild Bhakoot concern in our charts. Acharya Ji suggested a straightforward Ganesh-Gauri sankalpa before the wedding; call started 10 minutes late.",
      date: "Oct 2026",
      rating: 4,
      language: "Hindi",
      verified: false,
    },
  ],
  "post-wedding-ceremonies": [
    {
      id: "post-1",
      familyName: "Milind & Vasudha Apte",
      city: "Viman Nagar, Pune",
      ceremonyType: "Griha Pravesh & Satyanarayan Katha",
      title: "Warm threshold Kalash welcome and Katha",
      quote:
        "Welcoming our daughter-in-law with the rice-kalash threshold step followed by Satyanarayan Katha in clear English and Hindi made the morning memorable for everyone.",
      date: "Feb 2026",
      rating: 5,
      language: "Bilingual",
      verified: false,
    },
    {
      id: "post-2",
      familyName: "Deepak & Monika Bansal",
      city: "Bandra, Mumbai",
      ceremonyType: "Lakshmi-Narayan Blessings",
      title: "Punctual, calm, and thoughtful with senior elders",
      quote:
        "After three exhausting wedding days, we wanted a peaceful home blessing. Guruji handled everything from prasad guidance to samagri smoothly.",
      date: "Jan 2026",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "post-3",
      familyName: "ओंकार व गौरी कुलकर्णी",
      city: "कोथरूड, पुणे",
      ceremonyType: "वधू गृहप्रवेश व सत्यनारायण पूजा",
      title: "नववधूचे पारंपरिक स्वागत आणि कथा वाचन",
      quote:
        "लग्नानंतरच्या पहिल्याच दिवशी माप ओलांडणे, लक्ष्मी पूजन आणि सत्यनारायण कथा गुरुजींनी अगदी भावपूर्ण आणि स्पष्ट मराठीत पार पाडली.",
      date: "May 2026",
      rating: 5,
      language: "Marathi",
      verified: false,
    },
    {
      id: "post-4",
      familyName: "अभिषेक और निधि वर्मा",
      city: "रोहिणी, दिल्ली",
      ceremonyType: "सत्यनारायण कथा व हवन",
      title: "रिसेप्शन के बाद परिवार संग शांत पूजा",
      quote:
        "रिसेप्शन के अगले दिन सुबह घर में सत्यनारायण कथा रखी थी। आचार्य जी ने सभी पांच अध्यायों का सरल हिंदी में सार समझाया और प्रसाद भी बहुत शुभ बना।",
      date: "Dec 2025",
      rating: 5,
      language: "Hindi",
      verified: false,
    },
    {
      id: "post-5",
      familyName: "Karthik & Anjali Rao",
      city: "HSR Layout, Bengaluru",
      ceremonyType: "Griha Pravesh & Vastu Shanti",
      title: "New apartment blessing right after honeymoon",
      quote:
        "We shifted into our newly furnished flat a week after the wedding. Guruji performed a compact Vastu Shanti and Navgraha Homa without triggering corridor smoke sensors.",
      date: "Apr 2026",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "post-6",
      familyName: "ಸುಮಂತ್ ಮತ್ತು ಮೇಘನಾ ಭಟ್",
      city: "ವಿಜಯನಗರ, ಬೆಂಗಳೂರು",
      ceremonyType: "ಸತ್ಯನಾರಾಯಣ ವ್ರತ ಕಥೆ",
      title: "ಮದುವೆಯ ನಂತರ ಮನೆಯಲ್ಲಿ ಶಾಂತಿಯುತ ಪೂಜೆ",
      quote:
        "ಹೊಸ ದಂಪತಿಗಳಿಗೆ ಆಶೀರ್ವಾದ ನೀಡುವ ಸತ್ಯನಾರಾಯಣ ಪೂಜೆಯನ್ನು ಬಹಳ ಭಕ್ತಿಪೂರ್ವಕವಾಗಿ ಮತ್ತು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಕನ್ನಡದಲ್ಲಿ ನೆರವೇರಿಸಿದರು.",
      date: "Mar 2026",
      rating: 5,
      language: "Kannada",
      verified: false,
    },
    {
      id: "post-7",
      familyName: "Sagar & Priyanka Chavan",
      city: "Wakad, PCMC",
      ceremonyType: "Vastu Shanti & Navgraha Homa",
      title: "Society lift booking timed well with morning Muhurat",
      quote:
        "Our society only allows heavy items in the service lift before 9 AM. The team arrived early with brassware; only the mango toran had to be picked up locally.",
      date: "Jul 2026",
      rating: 4,
      language: "Bilingual",
      verified: false,
    },
    {
      id: "post-8",
      familyName: "Rishabh & Tanuja Jain",
      city: "Malviya Nagar, Jaipur",
      ceremonyType: "Mooh Dikhai & Ganesh Ashirwad",
      title: "Gentle pacing for relatives visiting from outstation",
      quote:
        "We had 25 relatives staying over after the wedding. Acharya Ji led a crisp 90-minute Ganesh-Lakshmi puja so everyone could catch afternoon flights comfortably.",
      date: "Aug 2026",
      rating: 5,
      language: "Hindi",
      verified: false,
    },
    {
      id: "post-9",
      familyName: "Nikhil & Pallavi Phanse",
      city: "Mulshi, Maharashtra",
      ceremonyType: "Satyanarayan & Couple Sankalpa",
      title: "Explained why post-wedding Satyanarayan is performed",
      quote:
        "Our friends had never attended a Satyanarayan Katha before. Guruji briefly explained each chapter's message about gratitude and truthfulness, keeping everyone engaged.",
      date: "Oct 2026",
      rating: 5,
      language: "English",
      verified: false,
    },
    {
      id: "post-10",
      familyName: "Sushant & Ketaki Limaye",
      city: "Dombivli, Mumbai",
      ceremonyType: "Laxmi Pujan & Ashirwad",
      title: "Traditional Marathi Vidhi with helpful checklist",
      quote:
        "The WhatsApp samagri list saved us guesswork after a hectic wedding week. Guruji arrived on time; flower garland delivery from the market was 15 minutes late.",
      date: "Sep 2026",
      rating: 4,
      language: "Marathi",
      verified: false,
    },
  ],
};

interface CeremonyReviewsSectionProps {
  slug: string;
  ceremonyTitle: string;
  customReviews?: CeremonyReviewItem[];
}

export function CeremonyReviewsSection({
  slug,
  ceremonyTitle,
  customReviews,
}: CeremonyReviewsSectionProps) {
  const reviews =
    customReviews ||
    REVIEWS_BY_SLUG[slug] ||
    REVIEWS_BY_SLUG["wedding-ceremony"];

  return (
    <PaginatedReviewGrid
      reviews={reviews.map((r) => ({
        id: r.id,
        name: r.familyName,
        location: r.city,
        subtitle: r.ceremonyType,
        title: r.title,
        quote: r.quote,
        date: r.date,
        rating: r.rating,
        language: r.language,
      }))}
      headingPrefix="Families Who Celebrated"
      headingHighlight={ceremonyTitle}
    />
  );
}
