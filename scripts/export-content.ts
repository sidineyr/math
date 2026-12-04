import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {modules,resources,frontiers,labs,checkedAt} from '../src/data/catalog';
import {lessons} from '../src/data/lessons';
import '../src/data/translations';
const target=resolve('content');mkdirSync(target,{recursive:true});
for(const[name,value]of Object.entries({concepts:modules,lessons,resources,frontiers,labs}))writeFileSync(resolve(target,`${name}.json`),JSON.stringify(value,null,2)+'\n');
writeFileSync(resolve(target,'catalog.json'),JSON.stringify({schemaVersion:1,referenceDate:checkedAt,modules,lessons,resources,frontiers,labs},null,2)+'\n');
console.log(`Conteúdo exportado: ${modules.length} percursos, ${lessons.length} aulas, ${labs.length} laboratórios, ${resources.length} recursos e ${frontiers.length} fichas.`);
