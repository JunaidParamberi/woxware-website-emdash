// KAT Group section. Anything left empty stays hidden on the site.
// Email and phone come from Company details in the EmDash admin.
export const site: { kat: { quote: string; person: string; results: { value: string; label: string }[] } } = {
  kat: {
    quote: '',
    person: '', // Name, job title
    results: [], // { value: '...', label: 'Time to send a quotation' }
  },
};
