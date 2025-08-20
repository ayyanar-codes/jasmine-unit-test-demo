import { Calc } from "../calc.js";

describe('Calculator Class test cases', function(){

    let  calc;

    beforeEach(function(){
        calc=new Calc();
        
    });

    it('Addtion operation test', function(){
        expect(calc.addition(2, 3)).toBe(5);
    });

    it('multiply operation test', function(){
        expect(calc.multiply(2, 3)).toBe(6);
    });


});