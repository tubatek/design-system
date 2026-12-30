import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('Vietnamese note dialog keeps the draft until an explicit decision',async({page})=>{
 await page.goto('/#grid')
 await page.getByLabel('Tiếng Việt').click()
 const cell=page.locator('[data-cell="0-5"]')
 await cell.dblclick({position:{x:16,y:22}})
 const dialog=page.getByRole('dialog',{name:'Sửa Ghi chú INV-00001'})
 const field=dialog.getByRole('textbox',{name:/Ghi chú/})
 await expect(field).toHaveValue('Q1')
 await field.fill('Bản nháp')
 await field.press('Tab')
 await expect(dialog.getByRole('button',{name:'Lưu'})).toBeFocused()
 await page.keyboard.press('Tab')
 await expect(dialog.getByRole('button',{name:'Hủy'})).toBeFocused()
 const {violations}=await new AxeBuilder({page}).include('.tt-grid-dialog').analyze()
 expect(violations.map(v=>v.id)).toEqual([])
 await dialog.getByRole('button',{name:'Hủy'}).press('Enter')
 await expect(cell).toBeFocused()
 await expect(cell).toHaveText('SửaQ1')
})
