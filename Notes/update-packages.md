
重大改版要使用i並加 @latest  

## 套件分類與相依性

- next.js  
  `pnpm up next`
- react.js  
  `pnpm up react react-dom @types/react @types/react-dom`
- tailwindcss  
  `pnpm up tailwindcss @tailwindcss/postcss postcss`
- eslint  
  `pnpm up eslint eslint-config-next`
- shadcn(包含lucide)  
  `pnpm up shadcn class-variance-authority cn lucide-react tw-animate-css @base-ui/react radix-ui`
- javascript  
  `pnpm up @types/bun @types/node`
- konva  
- heroui  

## 其他注意事項

- 改版後要注意  
  components.json、eslint.config.mjs、tsconfig.json、next.config.ts、package.json

## FAQ

- next.js是否還需要@tailwindcss/postcss、postcss?
