/* .vitepress/theme/index.ts */
import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme as ThemeConfig } from 'vitepress'
import {
    InjectionKey,
    NolebaseEnhancedReadabilitiesMenu,
    NolebaseEnhancedReadabilitiesScreenMenu,
    Options,
} from '@nolebase/vitepress-plugin-enhanced-readabilities/client'
import '@nolebase/vitepress-plugin-enhanced-readabilities/client/style.css'
import '@nolebase/vitepress-plugin-enhanced-mark/client/style.css'
import ICPFooter from '../../components/ICPFooter.vue'
import BSButton from '../../components/BSButton.vue'
import BSSection from '../../components/BSSection.vue'

//import './styles/vars.css'
//import './styles/main.css'


export const Theme: ThemeConfig = {
    extends: DefaultTheme,
    Layout: () => {
        return h(DefaultTheme.Layout, null, {
            // 为较宽的屏幕的导航栏添加阅读增强菜单
            'nav-bar-content-after': () => h(NolebaseEnhancedReadabilitiesMenu),
            // 为较窄的屏幕（通常是小于 iPad Mini）添加阅读增强菜单
            'nav-screen-content-after': () => h(NolebaseEnhancedReadabilitiesScreenMenu),
            // ICP备案信息页脚
            "doc-after": () => h(ICPFooter),
        })
    },
    enhanceApp({ app }) {
        app.provide<Options>(InjectionKey, {
            layoutSwitch: {
                defaultMode: 1,
            },
            spotlight: {
                defaultToggle: true,
            },
        } as Options)
            .component("ICPFooter", ICPFooter)
            .component("BSButton", BSButton)
            .component("BSSection", BSSection)
    },
}

export default Theme