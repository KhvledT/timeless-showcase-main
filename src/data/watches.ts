 import watchSovereign from '@/assets/watch-sovereign.jpg';
 import watchOceanus from '@/assets/watch-oceanus.jpg';
 import watchHeritage from '@/assets/watch-heritage.jpg';
 import watchVelocity from '@/assets/watch-velocity.jpg';
 
 export interface Watch {
   id: string;
   slug: string;
   name: string;
   collection: string;
   tagline: string;
   description: string;
   image: string;
   price: string;
   specs: {
     case: string;
     movement: string;
     waterResistance: string;
     diameter: string;
     powerReserve: string;
     crystal: string;
   };
   features: string[];
 }
 
 export interface Collection {
   id: string;
   name: string;
   description: string;
   watches: Watch[];
 }
 
 export const watches: Watch[] = [
   {
     id: '1',
     slug: 'sovereign-chronograph',
     name: 'Sovereign',
     collection: 'chronograph',
     tagline: 'Master of Time',
     description: 'The Sovereign Chronograph represents the pinnacle of horological achievement. Each timepiece is meticulously crafted over 18 months by our master watchmakers, featuring a hand-finished movement with 312 individual components.',
     image: watchSovereign,
     price: '€48,500',
     specs: {
       case: '18K Rose Gold',
       movement: 'Caliber AE-8147',
       waterResistance: '100m',
       diameter: '42mm',
       powerReserve: '72 hours',
       crystal: 'Sapphire',
     },
     features: ['Flyback chronograph', 'Date complication', 'Exhibition caseback', 'Hand-stitched alligator strap'],
   },
   {
     id: '2',
     slug: 'oceanus-diver',
     name: 'Oceanus',
     collection: 'sport',
     tagline: 'Born for the Deep',
     description: 'The Oceanus professional diving instrument combines uncompromising functionality with refined aesthetics. Tested to depths of 300 meters, it embodies our commitment to precision under pressure.',
     image: watchOceanus,
     price: '€32,800',
     specs: {
       case: 'Titanium Grade 5',
       movement: 'Caliber AE-5280',
       waterResistance: '300m',
       diameter: '44mm',
       powerReserve: '60 hours',
       crystal: 'Sapphire AR-coated',
     },
     features: ['Unidirectional rotating bezel', 'Helium escape valve', 'Super-LumiNova indices', 'Titanium bracelet'],
   },
   {
     id: '3',
     slug: 'heritage-classic',
     name: 'Heritage',
     collection: 'classic',
     tagline: 'Timeless Elegance',
     description: 'The Heritage Classic is a tribute to our founding principles. Its understated beauty speaks to those who appreciate the quiet confidence of true luxury.',
     image: watchHeritage,
     price: '€28,900',
     specs: {
       case: '18K Yellow Gold',
       movement: 'Caliber AE-3200',
       waterResistance: '50m',
       diameter: '38mm',
       powerReserve: '48 hours',
       crystal: 'Box sapphire',
     },
     features: ['Ultra-thin profile', 'Hand-guilloche dial', 'Deployant buckle', 'Alligator leather strap'],
   },
   {
     id: '4',
     slug: 'velocity-sport',
     name: 'Velocity',
     collection: 'sport',
     tagline: 'Precision in Motion',
     description: 'The Velocity Sport captures the spirit of competition. Engineered for those who demand performance without compromise, it combines cutting-edge materials with our signature craftsmanship.',
     image: watchVelocity,
     price: '€38,200',
     specs: {
       case: 'Black Ceramic',
       movement: 'Caliber AE-6500',
       waterResistance: '200m',
       diameter: '43mm',
       powerReserve: '55 hours',
       crystal: 'Sapphire AR-coated',
     },
     features: ['Tachymeter scale', 'Chronograph function', 'Rubber integrated strap', 'DLC coating'],
   },
 ];
 
 export const collections: Collection[] = [
   {
     id: 'chronograph',
     name: 'Chronograph',
     description: 'Precision timing instruments for the discerning collector',
     watches: watches.filter(w => w.collection === 'chronograph'),
   },
   {
     id: 'sport',
     name: 'Sport',
     description: 'Performance meets luxury',
     watches: watches.filter(w => w.collection === 'sport'),
   },
   {
     id: 'classic',
     name: 'Classic',
     description: 'Timeless elegance, enduring value',
     watches: watches.filter(w => w.collection === 'classic'),
   },
 ];
 
 export const heritageTimeline = [
   { year: 1892, title: 'The Beginning', description: 'Founded in Geneva by master watchmaker Antoine Éternité, with a vision to create timepieces of unparalleled precision.' },
   { year: 1923, title: 'The Innovation', description: 'Introduction of our first in-house movement, the Caliber AE-1, setting new standards for accuracy.' },
   { year: 1956, title: 'The Expedition', description: 'The Oceanus accompanies the first successful deep-sea exploration to 1,000 meters.' },
   { year: 1978, title: 'The Evolution', description: 'Launch of the Sovereign collection, establishing our position in haute horlogerie.' },
   { year: 2001, title: 'The Renaissance', description: 'Opening of our new manufacture in Vallée de Joux, combining tradition with innovation.' },
   { year: 2024, title: 'The Future', description: 'Continuing our legacy of excellence with the next generation of master watchmakers.' },
 ];
 
 export const craftSteps = [
   { step: 1, title: 'Design', description: 'Each timepiece begins as a vision, refined through countless iterations until perfection is achieved.', duration: '6 months' },
   { step: 2, title: 'Components', description: 'Over 300 individual parts are sourced and manufactured to our exacting specifications.', duration: '3 months' },
   { step: 3, title: 'Assembly', description: 'Master watchmakers hand-assemble each movement, a process requiring years of training.', duration: '4 months' },
   { step: 4, title: 'Finishing', description: 'Every surface is hand-finished using techniques passed down through generations.', duration: '3 months' },
   { step: 5, title: 'Testing', description: 'Rigorous quality control ensures each watch meets our uncompromising standards.', duration: '2 months' },
 ];