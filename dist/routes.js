// Keep explicit section links, but start a refreshed document at its beginning.
;(() => {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  const reload = performance.getEntriesByType?.('navigation')[0]?.type === 'reload'
  if (reload && /^#[a-z][\w-]*$/i.test(location.hash)) {
    history.replaceState(history.state, '', location.pathname + location.search)
  }
  const start = () => {
    if (!location.hash) window.scrollTo({top: 0, left: 0, behavior: 'instant'})
  }
  start()
  window.addEventListener('pageshow', e => {
    if (e.persisted) start()
  })
})()
window.routes={"/mvp-development.html":"MVP development","/mvp-cost-india.html":"MVP cost guide","/": "Home", "/white-label-development.html": "White-Label Development", "/careers.html": "Careers", "/terms.html": "Terms & Conditions", "/about.html": "Meet our CEO", "/sitemap.html": "Sitemap", "/start.html": "Project estimates", "/refund.html": "Cancellation & Refund Policy", "/technology-partnership.html": "Technology Partnership", "/privacy-policy.html": "Privacy Policy", "/work/ardo.html": "ARDO", "/service_pages/mobile.html": "Mobile apps", "/service_pages/tech.html": "Technology strategy", "/service_pages/digital.html": "Digital marketing", "/service_pages/ui.html": "UI/UX design", "/service_pages/software.html": "Custom software, ERP & CRM", "/service_pages/cloud.html": "Cloud & DevOps", "/service_pages/ai.html": "AI & machine learning", "/service_pages/web.html": "Websites & ecommerce", "/service_pages/quality.html": "Quality assurance", "/service_pages/brand.html": "Brand identity", "/work/neodym.html": "NeoDym Technologies", "/work/ghana-eipl.html": "Ghana Engineers Infra", "/work/s3ts.html": "S3TS", "/work/infinitas.html": "Infinitas Technologies", "/work/eboom.html": "eBoom", "/work/box-office.html": "Box-office", "/work/draftdelta-ai.html": "DraftDelta AI", "/work/rotortrace-ai.html": "RotorTrace AI", "/work/mytool.html": "MyTool", "/work/digital-wallet.html": "Digital Wallet", "/work/chitsmart.html": "ChitSmart", "/work/claimlens-ai.html": "ClaimLens AI", "/work/invite-studio.html": "Invite Studio", "/work/matchfolio.html": "MatchFolio", "/work/field-crm.html": "Field CRM", "/work/people-desk.html": "People Desk", "/work/stockflow-erp.html": "StockFlow ERP", "/work/tabbrief-ai.html": "TabBrief AI", "/work/replydesk-ai.html": "ReplyDesk AI"};window.roles=["Digital Marketing Executive", "Telecaller", "Business Development Executive", "Graphic Designer", "Video Editor"]
Object.assign(window.routes,{"/software-cost-estimator.html": "Software cost estimator", "/custom-erp-crm-development.html": "Custom ERP & CRM", "/white-label-software-development-india.html": "White-label delivery", "/mobile-app-development-company.html": "Mobile apps", "/dynamic-website-development.html": "Dynamic websites"})

Object.assign(window.routes,{"/erp-vs-off-the-shelf.html": "Custom ERP or off-the-shelf for distributors?", "/prototype-vs-mvp.html": "Clickable prototype or working MVP?", "/react-native-vs-native.html": "React Native or native development for an MVP?", "/ssr-vs-spa.html": "SSR or SPA for a customer portal?", "/agency-pilot-vs-retainer.html": "Agency delivery: paid pilot or dedicated team?", "/spreadsheet-to-crm.html": "When should a sales team move from Excel to CRM?"})
