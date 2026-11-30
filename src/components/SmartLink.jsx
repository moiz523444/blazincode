import { Link } from 'react-router-dom';

// "#section" → plain anchor on the current page; "/page" or "/page#section" → router Link;
// "http…"/"mailto:" → normal external link.
export default function SmartLink({ href, children, ...props }) {
  if (!href || href.startsWith('#') || /^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href || '#'} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} {...props}>
      {children}
    </Link>
  );
}
