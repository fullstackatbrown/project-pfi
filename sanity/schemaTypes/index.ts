import {type SchemaTypeDefinition} from 'sanity'

import {personType} from './personType'
import {eventType} from './eventType'
import {
  homepageCurriculumTopicType,
  homepageStatType,
  homepageStoryParagraphType,
  homepageType,
} from './homepageType'
import {partnerType} from './partnerType'

export const schema: {types: SchemaTypeDefinition[]} = {
  types: [
    personType,
    eventType,
    homepageStoryParagraphType,
    homepageStatType,
    homepageCurriculumTopicType,
    homepageType,
    partnerType,
  ],
}
