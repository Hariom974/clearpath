import {describe,it,expect} from 'vitest';import {auditText,simplify,library,samples} from './lib';
describe('ClearPath',()=>{it('scores plain text high',()=>{expect(auditText('The bus is late. We are sorry. Staff can help you.').score).toBeGreaterThan(80)});
it('flags hard text',()=>{expect(auditText('UTILIZE '.repeat(30)).score).toBeLessThan(70)});
it('simplifies',()=>{expect(simplify('Please utilize assistance')).toContain('use')});
it('library 60',()=>{expect(library).toHaveLength(60)});
it('samples',()=>{expect(samples.length).toBeGreaterThan(3)})});
