// Company details. Anything left empty stays hidden on the site.
type Site = {
  title: string;
  description: string;
  email: string;
  phone: string;
  kat: { quote: string; person: string; results: { value: string; label: string }[] };
};

export const site: Site = {
  title: 'Woxware | Business apps and AI agents, set up around you',
  description:
    'Woxware sets up open-source business apps and AI agents for sales, marketing, buying and projects. The system does the work and you make the decisions.',
  email: '',
  phone: '',
  kat: {
    quote: '',
    person: '', // Name, job title
    results: [], // { value: '...', label: 'Time to send a quotation' }
  },
};
