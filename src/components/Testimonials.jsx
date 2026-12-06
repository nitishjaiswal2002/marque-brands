const QUOTES = [
  {
    text: '“An authoritative trade and investor ecosystem to amplify brand positioning across high-intent partner networks—our multi-market outreach performed exceptionally.”',
    author: 'Liberty Shoes Ltd',
    role: 'National Retail Partner'
  },
  {
    text: '“Leveraging the digital brand onboarding and partner intelligence platform enabled us to onboard high-performing regional operators with consistent governance.”',
    author: 'IMS Learning Resources Pvt Ltd',
    role: 'Education & EdTech Partner'
  },
  {
    text: '“The advisory team demonstrated rare operational rigor, deal-structuring speed, and strategic execution from territory analysis through launch.”',
    author: 'Naturals Salon & Spa',
    role: 'Wellness & Grooming Leader'
  }
];

export default function Testimonials() {
  return (
    <div className="testimonials-grid" aria-label="Enterprise partner endorsements">
      {QUOTES.map((q) => (
        <article className="tile" key={q.author}>
          <p className="quote-text">{q.text}</p>
          <div className="quote-author">{q.author}</div>
          <div className="quote-role">{q.role}</div>
        </article>
      ))}
    </div>
  );
}
