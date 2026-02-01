
const fields = 'name,flags,region,population,cca3';
fetch(`https://restcountries.com/v3.1/all?fields=${fields}`)
  .then(async res => {
    console.log('Status:', res.status);
    const text = await res.text();
    console.log('Is Array?', text.startsWith('['));
    console.log('Body start:', text.substring(0, 50));
  })
  .catch(err => console.error('Fetch error:', err));
