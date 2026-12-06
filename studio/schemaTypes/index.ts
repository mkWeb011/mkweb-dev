import { blockContent } from './blockContent';
import { category } from './category';
import { post } from './post';
import { project } from './project';
import { service } from './service';
import { siteSettings } from './siteSettings';

/** Every document and object type the Studio knows about. */
export const schemaTypes = [siteSettings, service, project, post, category, blockContent];
