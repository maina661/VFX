import React from 'react';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';

const SocialIcon: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors duration-300 transform hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.7)]">
            {children}
        </a>
    );
};

const Contact: React.FC = () => {
  return (
    <SectionWrapper id="contact">
      <SectionTitle>Get In Touch</SectionTitle>
      <div className="grid lg:grid-cols-2 gap-12">
        <form className="space-y-6">
          <input type="text" placeholder="Your Name" className="w-full bg-gray-900 border border-gray-700 rounded-md p-3 focus:outline-none focus:border-gold transition-colors" />
          <input type="email" placeholder="Your Email" className="w-full bg-gray-900 border border-gray-700 rounded-md p-3 focus:outline-none focus:border-gold transition-colors" />
          <textarea placeholder="Your Message" rows={6} className="w-full bg-gray-900 border border-gray-700 rounded-md p-3 focus:outline-none focus:border-gold transition-colors"></textarea>
          <button type="submit" className="w-full bg-gold text-black font-bold uppercase tracking-widest py-3 px-8 border-2 border-gold hover:bg-transparent hover:text-gold transition-all duration-300">
            Send Message
          </button>
        </form>
        <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-cinzel text-gold mb-2">Contact Details</h3>
              <p className="text-gray-300">Email: contact@vfxstudio.com</p>
              <p className="text-gray-300">Phone: +254112019838</p>
            </div>
             <div>
              <h3 className="text-2xl font-cinzel text-gold mb-2">Follow Us</h3>
                <div className="flex space-x-6">
                    <SocialIcon href="https://wa.me/254112019838">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.902-.539-5.586-1.544l-6.303 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.452-4.433-9.887-9.889-9.887-5.452 0-9.887 4.434-9.889 9.887.001 2.231.612 4.275 1.719 6.054l-1.026 3.771 3.833-1.011zM11.892 8.01c-.136 0-.273.021-.402.061-.129.04-.253.095-.369.163-.116.069-.224.15-.318.248-.094.098-.173.206-.236.323-.062.117-.108.243-.136.375-.028.132-.042.268-.042.405v.358c.015.24.062.476.139.702.076.226.182.445.313.652.132.207.288.403.465.584.177.181.374.347.587.496.213.149.442.28.683.391.241.111.492.202.75.271.258.069.522.117.79.14.268.024.538.021.805-.005.267-.026.528-.074.78-.14.252-.067.496-.156.728-.263.232-.108.454-.234.66-.375.206-.142.398-.302.571-.476.173-.174.328-.365.46-.569.132-.204.24-.42.32-.642.08-.222.133-.452.158-.684.025-.232.025-.467.001-.702-.023-.235-.07-.465-.139-.688-.069-.223-.162-.435-.276-.63-.114-.195-.251-.376-.407-.539-.156-.163-.333-.304-.527-.417-.194-.113-.404-.2-.625-.26-.221-.059-.448-.09-.677-.093-.229-.003-.457.019-.682.065-.225.046-.443.116-.652.207-.209.091-.408.204-.594.334-.186.13-.357.28-.51.444-.153.165-.285.348-.391.544z"/></svg>
                    </SocialIcon>
                    <SocialIcon href="https://instagram.com"><svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441 1.441-.645 1.441-1.441-.645-1.44-1.441-1.44z"/></svg></SocialIcon>
                    <SocialIcon href="https://twitter.com"><svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.996-3.053 1.167-.898-.956-2.178-1.555-3.594-1.555-3.418 0-6.191 2.772-6.191 6.191 0 .486.055.959.16 1.41-5.145-.259-9.705-2.724-12.759-6.463-.532.915-.836 1.97-.836 3.091 0 2.148 1.093 4.043 2.758 5.155-.99-.031-1.921-.304-2.735-.754v.077c0 3.001 2.133 5.503 4.962 6.071-.518.141-1.063.216-1.625.216-.399 0-.786-.039-1.165-.114.789 2.46 3.078 4.264 5.793 4.314-2.118 1.659-4.788 2.648-7.693 2.648-.501 0-1-.029-1.488-.087 2.739 1.756 6.002 2.782 9.51 2.782 11.407 0 17.636-9.452 17.636-17.636 0-.269-.006-.537-.018-.804A12.655 12.655 0 0 0 24 4.557z"/></svg></SocialIcon>
                </div>
            </div>
            <div>
                <h3 className="text-2xl font-cinzel text-gold mb-2">Our Location</h3>
                <div className="aspect-video w-full rounded-lg overflow-hidden border-2 border-gray-800">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255282.3585374438!2d36.70737936165846!3d-1.302860274442168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1678886479603!5m2!1sen!2sus"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="VFX Studio Location in Nairobi, Kenya"
                    ></iframe>
                </div>
            </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
