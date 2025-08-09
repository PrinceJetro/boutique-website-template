import React, { useState, useEffect, useRef } from 'react';
import { FaWhatsapp, FaTimes, FaMinus, FaShoppingBag, FaSearch, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import styles from '../styles/ChatBot.module.css';
import products from '../data/products';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [currentStep, setCurrentStep] = useState('greeting');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [userName, setUserName] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        addBotMessage("👋 Hi there! Welcome to **Boutique Luxury Fashion**! 🛍️\n\nI'm your personal shopping assistant. How can I help you today?");
        setTimeout(() => {
          showOptions();
        }, 1000);
      }, 500);
    }
  }, [isOpen]);

  const addBotMessage = (text, options = null) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      type: 'bot',
      text,
      options,
      timestamp: new Date()
    }]);
  };

  const addUserMessage = (text) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      type: 'user',
      text,
      timestamp: new Date()
    }]);
  };

  const showOptions = () => {
    const options = [
      { text: "🛍️ Browse Products", action: "browse" },
      { text: "👕 Shop by Category", action: "categories" },
      { text: "🔍 Search Products", action: "search" },
      { text: "📞 Contact Support", action: "contact" },
      { text: "❓ Help & FAQ", action: "help" }
    ];
    addBotMessage("What would you like to do?", options);
  };

  const getUniqueCategories = () => {
    const categories = [...new Set(products.map(product => product.category))];
    return categories.map(category => ({
      text: `${category === 'Female' ? '👗' : category === 'Male' ? '👔' : '👕'} ${category}`,
      action: "category",
      value: category
    }));
  };

  const handleOptionClick = (option) => {
    addUserMessage(option.text);
    
    setTimeout(() => {
      switch (option.action) {
        case 'browse':
          handleBrowse();
          break;
        case 'categories':
          handleCategories();
          break;
        case 'search':
          handleSearch();
          break;
        case 'contact':
          handleContact();
          break;
        case 'help':
          handleHelp();
          break;
        case 'category':
          handleCategorySelection(option);
          break;
        case 'product_detail':
          handleProductDetail(option.product);
          break;
        case 'whatsapp_buy':
          handleWhatsAppBuy(option.product);
          break;
        case 'call_order':
          handleCallOrder(option.product);
          break;
        case 'call_now':
          handleCallNow();
          break;
        case 'main_menu':
          handleMainMenu();
          break;
        default:
          break;
      }
    }, 500);
  };

  const handleBrowse = () => {
    addBotMessage("Great! Let me show you our latest collection. What type of clothing are you looking for?");
    setTimeout(() => {
      addBotMessage("Choose a category:", getUniqueCategories());
    }, 1000);
  };

  const handleCategories = () => {
    addBotMessage("Here are our main categories:");
    setTimeout(() => {
      addBotMessage("Which category interests you?", getUniqueCategories());
    }, 1000);
  };

  const handleSearch = () => {
    addBotMessage("🔍 What are you looking for? You can search by:\n• Product name\n• Category\n• Color\n• Size\n\nJust type what you need!");
    setCurrentStep('search');
  };

  const handleContact = () => {
    addBotMessage("📞 Here's how you can reach us:");
    setTimeout(() => {
      const contactOptions = [
        { text: "📱 Call Us", action: "call" },
        { text: "📧 Email Support", action: "email" },
        { text: "📍 Store Location", action: "location" },
        { text: "💬 Live Chat", action: "live_chat" }
      ];
      addBotMessage("Choose your preferred contact method:", contactOptions);
    }, 1000);
  };

  const handleHelp = () => {
    addBotMessage("❓ Here are some common questions:");
    setTimeout(() => {
      const helpOptions = [
        { text: "📏 How to measure size?", action: "size_guide" },
        { text: "🚚 Shipping & Delivery", action: "shipping" },
        { text: "💳 Payment Methods", action: "payment" },
        { text: "↩️ Returns & Exchanges", action: "returns" },
        { text: "🔙 Back to Main Menu", action: "main_menu" }
      ];
      addBotMessage("What would you like to know?", helpOptions);
    }, 1000);
  };

  const handleCategorySelection = (category) => {
    setSelectedCategory(category.value);
    const categoryProducts = products.filter(p => p.category === category.value);
    setFilteredProducts(categoryProducts);
    
    addBotMessage(`Great choice! Here are some ${category.text.toLowerCase()} we have:`);
    
    setTimeout(() => {
      addBotMessage("🔄 Loading products...");
      setTimeout(() => {
        if (categoryProducts.length === 0) {
          addBotMessage("No products found in this category.");
          showOptions();
          return;
        }

        let productText = "Here are some popular items:\n\n";
        categoryProducts.slice(0, 4).forEach((product) => {
          productText += `${product.category === 'Female' ? '👗' : product.category === 'Male' ? '👔' : '👕'} **${product.name}** - ₦${product.price.toLocaleString()}\n`;
        });
        
        addBotMessage(productText);
        setTimeout(() => {
          const productOptions = categoryProducts.slice(0, 4).map(product => ({
            text: `📋 View ${product.name} Details`,
            action: "product_detail",
            product: product
          }));
          
          productOptions.push(
            { text: "🛒 Browse All Products", action: "browse" },
            { text: "🔙 Back to Categories", action: "categories" }
          );
          
          addBotMessage("What would you like to do?", productOptions);
        }, 1000);
      }, 1500);
    }, 1000);
  };

  const handleProductDetail = (product) => {
    setSelectedProduct(product);
    
    const detailsText = `📋 **${product.name.toUpperCase()}**\n\n` +
      `• Price: ₦${product.price.toLocaleString()}\n` +
      `• Material: ${product.material}\n` +
      `• Available sizes: ${product.sizes.join(', ')}\n` +
      `• Colors: ${product.colors.join(', ')}\n` +
      `• Rating: ${product.rating}/5 ⭐\n\n` +
      `${product.description}`;
    
    addBotMessage(detailsText);
    
    setTimeout(() => {
      const purchaseOptions = [
        { 
          text: "💬 Buy via WhatsApp", 
          action: "whatsapp_buy",
          product: product
        },
        { 
          text: "📞 Call to Order", 
          action: "call_order",
          product: product
        },
        { text: "🔙 Back to Products", action: "back_to_products" }
      ];
      addBotMessage("How would you like to proceed?", purchaseOptions);
    }, 1000);
  };

  const handleWhatsAppBuy = (product) => {
    const message = `Hi! I want to buy ${product.name} (₦${product.price.toLocaleString()}). Can you help me?`;
    const encodedMessage = encodeURIComponent(message);
    
    addBotMessage("📱 Perfect! I'll connect you to our WhatsApp sales team.\n\nThey'll help you complete your purchase and answer any questions.\n\nOpening WhatsApp...");
    setTimeout(() => {
      window.open(`https://wa.me/2348088981691?text=${encodedMessage}`, '_blank');
      addBotMessage("✅ WhatsApp opened! Our team will assist you shortly.\n\nIs there anything else I can help you with?");
      setTimeout(() => {
        showOptions();
      }, 1000);
    }, 2000);
  };

  const handleCallOrder = (product) => {
    const productInfo = product ? ` about ${product.name} (₦${product.price.toLocaleString()})` : '';
    addBotMessage(`📞 Great choice! Our sales team is ready to help${productInfo}.\n\nCall us at: **+234 808 898 1691**\n\nBusiness Hours:\n• Mon-Fri: 9:00 AM - 7:00 PM\n• Sat: 10:00 AM - 6:00 PM\n• Sun: 12:00 PM - 5:00 PM`);
    setTimeout(() => {
      const callOptions = [
        { text: "📞 Call Now", action: "call_now" },
        { text: "🔙 Back to Options", action: "main_menu" }
      ];
      addBotMessage("What would you like to do?", callOptions);
    }, 1000);
  };

  const handleCallNow = () => {
    addBotMessage("📞 Connecting you to our sales team...");
    setTimeout(() => {
      window.open('tel:+2348088981691');
      addBotMessage("✅ Call initiated! Our team will assist you.\n\nThank you for choosing Boutique Luxury Fashion! 🛍️");
    }, 1000);
  };

  const handleMainMenu = () => {
    addBotMessage("🔙 Back to main menu!");
    setTimeout(() => {
      showOptions();
    }, 500);
  };

  const handleMessage = (message) => {
    if (currentStep === 'search') {
      addBotMessage(`🔍 Searching for "${message}"...`);
      setTimeout(() => {
        const searchResults = products.filter(product => 
          product.name.toLowerCase().includes(message.toLowerCase()) ||
          product.description.toLowerCase().includes(message.toLowerCase()) ||
          product.tags.some(tag => tag.toLowerCase().includes(message.toLowerCase()))
        ).slice(0, 5);

        if (searchResults.length > 0) {
          let resultsText = "I found these items:\n\n";
          searchResults.forEach(product => {
            resultsText += `${product.category === 'Female' ? '👗' : product.category === 'Male' ? '👔' : '👕'} **${product.name}** - ₦${product.price.toLocaleString()}\n`;
          });
          
          addBotMessage(resultsText);
          
          const productOptions = searchResults.map(product => ({
            text: `📋 View ${product.name} Details`,
            action: "product_detail",
            product: product
          }));
          
          productOptions.push({ text: "🔙 Back to Main Menu", action: "main_menu" });
          addBotMessage("Would you like to see details of any product?", productOptions);
        } else {
          addBotMessage("No products found matching your search. Try different keywords.");
          showOptions();
        }
        
        setCurrentStep('greeting');
      }, 1500);
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    const input = e.target.elements.message;
    const message = input.value.trim();
    
    if (message) {
      addUserMessage(message);
      input.value = '';
      handleMessage(message);
    }
  };

  const renderMessage = (message) => {
    return (
      <div key={message.id} className={`${styles.message} ${styles[message.type]}`}>
        <div className={styles.messageContent}>
          <div className={styles.messageText}>{message.text}</div>
          {message.options && (
            <div className={styles.options}>
              {message.options.map((option, index) => (
                <button
                  key={index}
                  className={styles.option}
                  onClick={() => handleOptionClick(option)}
                >
                  {option.text}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={styles.timestamp}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button 
          className={styles.chatButton}
          onClick={() => setIsOpen(true)}
        >
          <FaWhatsapp />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`${styles.chatWindow} ${isMinimized ? styles.minimized : ''}`}>
          {/* Header */}
          <div className={styles.chatHeader}>
            <div className={styles.chatInfo}>
              <div className={styles.avatar}>
                <FaWhatsapp />
              </div>
              <div className={styles.chatDetails}>
                <h3>Boutique Assistant</h3>
                <span className={styles.status}>Online</span>
              </div>
            </div>
            <div className={styles.chatActions}>
              <button onClick={() => setIsMinimized(!isMinimized)}>
                <FaMinus />
              </button>
              <button onClick={() => setIsOpen(false)}>
                <FaTimes />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className={styles.messagesContainer}>
            {messages.map(renderMessage)}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form className={styles.inputContainer} onSubmit={handleSendMessage}>
            <input
              type="text"
              name="message"
              placeholder="Type your message..."
              className={styles.messageInput}
            />
            <button type="submit" className={styles.sendButton}>
              <FaWhatsapp />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatBot;