import { describe, it, expect } from 'vitest' 
import { formatCentsToCurrency, parseCurrencyToCents } from '../money' // ajuste o caminho se necessário 
// 

describe('Regra de Negócio: Conversão de Moeda (money.ts)', () => { 
    it('deve converter centavos para string formatada em Reais', () => { 
        expect(formatCentsToCurrency(1500)).toBe('R$ 15,00') 
        expect(formatCentsToCurrency(0)).toBe('R$ 0,00') 
    }) 
    
    it('deve converter string digitada para valor inteiro em centavos', () => { 
        expect(parseCurrencyToCents('15.00')).toBe(1500) 
        expect(parseCurrencyToCents('100,50')).toBe(10050) 
    }) 
});