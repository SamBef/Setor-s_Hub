import { defineConfig }   from 'sanity';
import { structureTool }  from 'sanity/structure';
import { visionTool }     from '@sanity/vision';
import { structure }      from './studio/structure';
import { product }        from './schemas/product';
import { fishermanStory } from './schemas/fishermanStory';
import { origin }         from './schemas/origin';
import { heroContent }    from './schemas/heroContent';
import { siteSettings }   from './schemas/siteSettings';
import { ourStory }       from './schemas/ourStory';
import { legalPage }      from './schemas/legalPage';

export default defineConfig({
  name:      'setors-hub',
  title:     "Setor's Hub",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset:   process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',

  plugins: [
    structureTool({ structure }),
    visionTool(),
  ],

  schema: {
    types: [product, fishermanStory, origin, heroContent, siteSettings, ourStory, legalPage],
  },
});
