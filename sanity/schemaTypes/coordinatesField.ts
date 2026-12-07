import {defineField} from 'sanity'
import {GeopointMapInput} from '../components/GeopointMapInput'

/** Map pin shown on the site's /map page. Shared by partner and location. */
export const coordinatesField = defineField({
  name: 'coordinates',
  title: 'Map pin',
  type: 'geopoint',
  description: 'Where this shows on the map. Leave empty to list it without a pin.',
  components: {input: GeopointMapInput},
})
