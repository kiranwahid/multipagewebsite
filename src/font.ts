
import { ABeeZee, Abhaya_Libre, IBM_Plex_Serif, Instrument_Sans, Inter, Italiana } from 'next/font/google';

export const italiana = Italiana({
    weight: '400', // Italiana only supports one weight
    subsets: ['latin'], // Define the subset(s) you want to load
    display: 'swap', // Use 'swap' to display the fallback font until Italiana is loaded
  });

  export const inter = Inter({
    subsets: ['latin'], // Define the subset(s) you want to load
    weight: ['400', '500', '700'], // Specify the weights you need (optional)
    display: 'swap', // Use 'swap' to display a fallback font until Inter loads
  });

  export const instrumentSans = Instrument_Sans({
    weight: ['400', '700'], // Specify the weights you need
    subsets: ['latin'], // Define the subset(s) you want to load
    display: 'swap', // Use 'swap' for better performance
  });

  
  export const abhayaLibre = Abhaya_Libre({
    weight: ['400', '500', '600', '700', '800'], // Specify the weights you need
    subsets: ['latin', 'sinhala'], // Define the subset(s) you want to load
    display: 'swap', // Use 'swap' for better performance
  });

  
  export const aBeezee = ABeeZee({
    weight: ['400'], // Specify the weights you need
    subsets: ['latin'], // Define the subset(s) you want to load
    display: 'swap', // Use 'swap' for better performance
  })

  
  export const implexserif = IBM_Plex_Serif({
    weight: ['400'], // Specify the weights you need
    subsets: ['latin'], // Define the subset(s) you want to load
    display: 'swap', // Use 'swap' for better performance
  })
