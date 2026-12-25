import { createFileRoute } from '@tanstack/react-router';
import { Studio } from '@/components/studio/Studio';
export const Route = createFileRoute('/')({
 validateSearch: (search: Record<string, unknown>): { project?: string } => typeof search['project'] === 'string' ? {project:search['project']} : {},
 head: () => ({meta:[{title:'Новая серия — Мультстудия'},{name:'description',content:'Превратите идею в уникальный детский сценарий с Lovable AI: смешные диалоги, сцены и 3D-промпты.'},{property:'og:title',content:'Мультстудия — создаём маленькие чудеса'},{property:'og:description',content:'Студия детских сценариев и раскадровок с настоящим ИИ.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Index,
});
function Index() { const {project} = Route.useSearch(); return <Studio section="new" {...(project ? {projectId:project} : {})}/>; }
