import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readLocal,writeLocal,clearLocalData} from '../src/utils';
test('armazenamento bloqueado preserva notas temporárias para exportação e permite removê-las',()=>{Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem(){throw new Error('blocked');},setItem(){throw new Error('blocked');}}});const notes=[{id:'test',text:'Uma descoberta de teste'}];assert.equal(writeLocal('math.notes.v1',notes),false);assert.deepEqual(readLocal('math.notes.v1',[]),notes);clearLocalData();assert.deepEqual(readLocal('math.notes.v1',[]),[]);Reflect.deleteProperty(globalThis,'localStorage');});
