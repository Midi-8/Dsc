/**
 * DSC — Domingos Silva & Cunha, Lda.
 * Tailwind Configuration — Cream, White, Beige, Blue & Subtle Gold
 */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        serif:  ['"Castoro"', 'Georgia', 'serif'],
        sans:   ['"Montserrat"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        ribbon: ['"Manrope"', '"Montserrat"', 'sans-serif'],
      },
      colors: {
        dsc: {
          white:    '#FFFFFF',
          paper:    '#F3EDE2',   /* bege linho / branco sujo */
          cream:    '#F3EDE2',
          stone:    '#EAE1D3',   /* bege suave */
          beige:    '#EAE1D3',
          line:     '#DDD3C3',   /* linha bege */
          ink:      '#1A354D',   /* azul atlântico profundo */
          blue:     '#1A354D',
          blueSoft: '#2B5273',
          body:     '#3C4954',   /* cinza-azulado suave */
          muted:    '#6E7882',
          earth:    '#B5945B',   /* dourado subtil */
          gold:     '#B5945B',
          goldSoft: '#C9AB74',
          olive:    '#2B5273',   /* azul médio nos destaques */
          oliveBg:  '#EBF1F5',   /* azul muito claro para feedback */
        }
      },
      letterSpacing: {
        tightDisplay: '-0.025em',
        label:        '0.14em',
      }
    }
  }
};
