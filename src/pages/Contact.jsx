import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import styles from '../styles/Contact.module.css';

const Contact = () => {
  return (
    <div className={styles.contactPage}>
      <h1 className={styles.pageTitle}>Contact Us</h1>
      
      <div className={styles.contactContainer}>
        <div className={styles.contactInfo}>
          <h2 className={styles.sectionTitle}>Get in Touch</h2>
          
          <div className={styles.contactItem}>
            <FaMapMarkerAlt className={styles.contactIcon} />
            <div>
              <h3>Our Boutique</h3>
              <p>123 Fashion Street, Style City</p>
            </div>
          </div>
          
          <div className={styles.contactItem}>
            <FaPhone className={styles.contactIcon} />
            <div>
              <h3>Phone</h3>
              <p>+123 456 7890</p>
            </div>
          </div>
          
          <div className={styles.contactItem}>
            <FaEnvelope className={styles.contactIcon} />
            <div>
              <h3>Email</h3>
              <p>info@boutique.com</p>
            </div>
          </div>
          
          <div className={styles.businessHours}>
            <h3>Business Hours</h3>
            <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
            <p>Saturday: 10:00 AM - 6:00 PM</p>
            <p>Sunday: 12:00 PM - 5:00 PM</p>
          </div>
          
          <div className={styles.socialMedia}>
            <h3>Follow Us</h3>
            <div className={styles.socialIcons}>
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
            </div>
          </div>
        </div>
        
        <div className={styles.contactForm}>
          <h2 className={styles.sectionTitle}>Send Us a Message</h2>
          <form>
            <div className={styles.formGroup}>
              <label htmlFor="name">Name</label>
              <input 
                type="text" 
                id="name" 
                required 
                placeholder="Your full name" 
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input 
                type="email" 
                id="email" 
                required 
                placeholder="Your email address" 
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="subject">Subject</label>
              <input 
                type="text" 
                id="subject" 
                placeholder="Subject of your message" 
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                rows="5" 
                required 
                placeholder="Your message here..."
              ></textarea>
            </div>
            
            <button type="submit" className={styles.submitBtn}>
              Send Message
            </button>
          </form>
        </div>
      </div>
      
      <div className={styles.mapContainer}>
        <h2 className={styles.sectionTitle}>Find Our Store</h2>
        <div className={styles.mapEmbed}>
          <iframe 
            title="Boutique Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215209132873!2d-73.9878449245258!3d40.75798597138992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzI4LjgiTiA3M8KwNTknMTAuNyJX!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;