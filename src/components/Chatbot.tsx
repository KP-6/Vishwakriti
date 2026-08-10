import React, { useState } from 'react';

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! How can I help you today? Feel free to ask about our products, recommendations, or anything else.' }
  ]);
  const [input, setInput] = useState('');

  const faq = [

  { question:"Hi",answer:"Hi,how can I assist you?"},
    {question: "Hello", answer: "Hello! Let me know if you'd like assistance with categories, offers, or your cart!"},
    {question: "What products do you sell?", answer: "We sell handcrafted items like pottery, textiles, jewelry, and home decor." },
  { question: "How can I make a purchase?", answer: "Browse our collection, select an item, and proceed to checkout!" },
  { question: "Do you offer international shipping?", answer: "Yes, we ship worldwide. Check our shipping policy for more details." },
  { question: "What is Vishwakriti?", answer: "Vishwakriti is a marketplace celebrating India's rich cultural heritage through handcrafted treasures." },
  { question: "Where are your products made?", answer: "Our products are handcrafted by artisans from various regions of India, each reflecting the local culture and traditions." },
  { question: "How are your products made?", answer: "Our products are made using traditional techniques passed down through generations, with a focus on quality and craftsmanship." },
  { question: "Can I customize a product?", answer: "Yes, some of our products can be customized. Please reach out to us for more information." },
  { question: "How do I contact customer service?", answer: "You can contact our customer service via email at support@vishwakriti.com or through the 'Contact Us' page." },
  { question: "What is your return policy?", answer: "We offer a 30-day return policy for most items. Please visit our Returns & Exchanges page for more details." },
  { question: "Can I track my order?", answer: "Yes, once your order is shipped, you will receive a tracking number to monitor its progress." },
  { question: "What payment methods do you accept?", answer: "We accept payments via credit/debit cards, PayPal, and other secure online payment options." },
  { question: "Is the website secure for online payments?", answer: "Yes, we use SSL encryption to ensure that your personal and payment information is secure." },
  { question: "Are your products eco-friendly?", answer: "Yes, we promote sustainability by supporting eco-friendly artisans and using natural materials." },
  { question: "Do you offer gift wrapping?", answer: "Yes, we offer gift wrapping for most items. You can select this option at checkout." },
  { question: "What are the shipping charges?", answer: "Shipping charges depend on the destination and size of your order. You can check the shipping cost at checkout." },
  { question: "How long does it take to deliver an order?", answer: "Delivery times vary by location, but generally, it takes 7-14 days for domestic shipping and 2-3 weeks for international shipping." },
  { question: "Can I cancel my order?", answer: "Orders can be canceled within 24 hours of purchase. Please contact us immediately if you need to cancel." },
  { question: "What types of jewelry do you sell?", answer: "We offer a wide range of handcrafted jewelry, including necklaces, earrings, bracelets, and rings, made from silver, gold, and traditional metals." },
  { question: "What materials are used in your pottery?", answer: "Our pottery is made from clay, often combined with natural materials like stone and minerals for texture and design." },
  { question: "Are the dyes used in your textiles safe?", answer: "Yes, we use natural and eco-friendly dyes for our textiles, ensuring they are safe and non-toxic." },
  { question: "Do you have any wooden products?", answer: "Yes, we offer handcrafted wooden products like furniture, home decor, and kitchenware, made from sustainable wood." },
  { question: "Can I buy in bulk for a special event?", answer: "Yes, we offer bulk purchasing options. Please contact us for special rates and customization." },
  { question: "Do your artisans sign the products?", answer: "Some of our artisans sign their creations to add a personal touch, but not all products are signed." },
  { question: "What are your best-selling products?", answer: "Our best-selling products include traditional pottery, handwoven textiles, and intricately designed jewelry." },
  { question: "What is the history behind your jewelry designs?", answer: "Our jewelry designs are inspired by traditional Indian craftsmanship and are often based on cultural and historical motifs." },
  { question: "How can I learn more about the artisans?", answer: "Each product page has detailed information about the artisan, their craft, and the techniques used." },
  { question: "Do you sell any clothing?", answer: "Yes, we offer a selection of handcrafted clothing, including sarees, kurtas, and shawls, made with natural fabrics." },
  { question: "Are your products handmade?", answer: "Yes, all of our products are handcrafted by skilled artisans using traditional methods." },
  { question: "Do you offer any traditional Indian art pieces?", answer: "Yes, we offer a variety of traditional Indian art pieces, including paintings, sculptures, and wall hangings." },
  { question: "Can I find rare or vintage items on your website?", answer: "Yes, we occasionally offer rare or vintage handcrafted items that reflect India's rich cultural history." },
  { question: "What makes your pottery unique?", answer: "Our pottery is crafted using age-old techniques, with unique glazes and intricate designs that reflect the artisan’s heritage." },
  { question: "What are the benefits of supporting local artisans?", answer: "By supporting local artisans, you help preserve traditional crafts, create sustainable livelihoods, and promote cultural heritage." },
  { question: "Do you offer a loyalty program?", answer: "We are planning to launch a loyalty program soon. Stay tuned for updates!" },
  { question: "Can I gift a product to someone?", answer: "Yes, you can select the gift option at checkout and we will wrap and send the gift on your behalf." },
  { question: "Do you have eco-friendly packaging?", answer: "Yes, we use eco-friendly packaging made from recycled and biodegradable materials." },
  { question: "Can I get a discount on my first purchase?", answer: "Yes, new customers can enjoy a discount on their first purchase. Use the code WELCOME at checkout." },
  { question: "Do you have any limited-edition items?", answer: "Yes, we occasionally offer limited-edition products that are available only in small quantities." },
  { question: "What is the craftsmanship behind your textiles?", answer: "Our textiles are handwoven by artisans using traditional looms and techniques, creating unique patterns and textures." },
  { question: "How can I support the artisans?", answer: "You can support artisans by purchasing their products, sharing their stories, and promoting their craft." },
  { question: "Do you sell any home decor items?", answer: "Yes, we offer a range of handcrafted home decor items, including rugs, vases, and candle holders." },
  { question: "How can I find a specific product?", answer: "Use our search feature or browse through categories like pottery, jewelry, textiles, or home decor." },
  { question: "Do you offer any educational content about the crafts?", answer: "Yes, we offer blog posts and articles about the history, techniques, and artisans behind the products." },
  { question: "What is the difference between your traditional and modern pottery?", answer: "Our traditional pottery uses time-honored techniques, while our modern pottery incorporates contemporary designs and finishes." },
  { question: "How do I care for my handcrafted jewelry?", answer: "To keep your jewelry looking beautiful, clean it regularly with a soft cloth and store it in a dry place to avoid tarnishing." },
  { question: "Are your products ethically sourced?", answer: "Yes, we ensure that all our products are ethically sourced and made by artisans under fair working conditions." },
  { question: "Do you sell any seasonal products?", answer: "Yes, we offer seasonal collections, especially during festivals like Diwali and Christmas." },
  { question: "How can I get updates about new products?", answer: "You can subscribe to our newsletter to receive updates about new products and special offers." },
  { question: "What is the best way to clean my textiles?", answer: "We recommend handwashing or dry cleaning your textiles to preserve their beauty and longevity." },
  { question: "Can I find products for a specific occasion?", answer: "Yes, we offer products suited for various occasions like weddings, festivals, and home decoration." },
  { question: "Do you offer any collaborative products?", answer: "Yes, we occasionally collaborate with artists and designers to create exclusive collections." },
  { question: "Can I visit your store in person?", answer: "Currently, we only operate online, but you can browse and purchase our products through our website." },
  { question: "How can I share my feedback?", answer: "You can leave feedback on our website or contact us via email. We value your input!" },
  { question: "What makes your home decor items special?", answer: "Our home decor items are designed by skilled artisans and made with quality materials, reflecting unique cultural heritage." },
  { question: "Are your products suitable for gifting?", answer: "Yes, many of our products are perfect for gifting, especially during holidays and special occasions." },
  { question: "How can I know if a product is available?", answer: "If a product is out of stock, you can join the waitlist or contact us to inquire about availability." },
  { question: "Do you have any special collections?", answer: "Yes, we offer curated collections based on themes like traditional festivals, modern home decor, and cultural heritage." },
  { question: "How do you ensure the quality of your products?", answer: "We ensure the quality of our products through careful selection of materials, artisan skills, and regular quality checks." },
  { question: "Do you have any discounts for students or teachers?", answer: "At the moment, we don't offer specific discounts for students or teachers, but we have periodic sales and promotions." },
  { question: "What can I do if my product is damaged?", answer: "If your product arrives damaged, please contact us within 48 hours, and we will arrange for a replacement or refund." }
];


  // Function to check if user input matches FAQ and return appropriate response
  const getFAQResponse = (query: string) => {
    const lowerQuery = query.toLowerCase();
    const match = faq.find(faq => lowerQuery.includes(faq.question.toLowerCase()));
    return match ? match.answer : null;
  };

  // Function to handle keyword matching for broader questions
  const getAnswerByKeywords = (query: string) => {
    const lowerQuery = query.toLowerCase();
    const possibleMatches = faq.filter(faq => lowerQuery.includes(faq.answer.toLowerCase()) || lowerQuery.includes(faq.question.toLowerCase()));

    if (possibleMatches.length > 0) {
      // If no exact FAQ match, return the first relevant match
      return possibleMatches[0].answer;
    }

    return null; // No match found
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Add user's message to the chat
    const newMessages = [...messages, { from: 'user', text: input }];
    setMessages(newMessages);

    // Check if the input matches any FAQ exactly
    const faqResponse = getFAQResponse(input);
    if (faqResponse) {
      // If FAQ match, send the predefined response
      setMessages([...newMessages, { from: 'bot', text: faqResponse }]);
      setInput('');
      return;
    }

    // Check if the input matches any FAQ based on keywords or similar terms
    const keywordResponse = getAnswerByKeywords(input);
    if (keywordResponse) {
      setMessages([...newMessages, { from: 'bot', text: keywordResponse }]);
      setInput('');
      return;
    }

    // If no match is found, call the backend to get an AI response
    const response = await fetch('http://localhost:3000/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: input }),
    });

    const data = await response.json();
    setMessages([...newMessages, { from: 'bot', text: data.answer }]);
    setInput('');
  };

  // Handle key press event for "Enter" key
  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      sendMessage(); // Call sendMessage when Enter is pressed
    }
  };

  return (
    <div className="fixed bottom-5 right-5">
      {/* Toggle Chatbot */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-amber-900 text-white p-3 rounded-full shadow-lg"
      >
        {isOpen ? 'Close Chat' : 'Chat'}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="w-80 h-96 bg-white rounded-lg shadow-lg flex flex-col p-4">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto mb-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`mb-2 ${
                  msg.from === 'bot' ? 'text-left text-amber-900' : 'text-right text-gray-700'
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input Field */}
          <div className="flex">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress} // Listen for the Enter key press
              placeholder="Ask something..."
              className="flex-1 border border-gray-300 rounded-l-md px-4 py-2"
            />
            <button
              onClick={sendMessage}
              className="bg-amber-900 text-white px-4 py-2 rounded-r-md"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
