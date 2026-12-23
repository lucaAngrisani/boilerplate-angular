---
applyTo: "src/app/components/**,src/app/pages/**,src/app/shared/**"
---

# Angular v22 – Component Guidelines

## File Structure

Each component lives in its own folder:

```
my-feature/
├── my-feature.component.ts
├── my-feature.component.html
├── my-feature.component.scss
└── my-feature.component.spec.ts
```

## Template: New Control Flow

Always use `@if`, `@for`, `@switch` instead of structural directives:

```html
@if (isLoading()) {
<app-spinner />
} @else {
<ul>
  @for (item of items(); track item.id) {
  <li>{{ item.name }}</li>
  } @empty {
  <li>No items found.</li>
  }
</ul>
}
```

## Defer Blocks

Lazy-load heavy sections with `@defer`:

```html
@defer (on viewport) {
<app-heavy-chart [data]="chartData()" />
} @placeholder {
<div class="placeholder">Loading chart…</div>
}
```

## Change Detection

This app is **zoneless** (`provideZonelessChangeDetection()` in `app.config.ts`). Angular v22 uses `ChangeDetectionStrategy.OnPush` by default, so leave `changeDetection` unspecified in components.

Signal updates read by a template and other supported notifications schedule the necessary checks. Do not add `ChangeDetectionStrategy.Eager` just to preserve the pre-v22 default; use it only for a deliberate, documented need.

## Page Components

Page components (in `src/app/pages/`) are the direct targets of routes. They:

- Inject stores or services.
- Delegate UI logic to child components.
- Are lazy-loaded via `loadComponent`.

```ts
// router/app.routes.ts
{
  path: 'dashboard',
  loadComponent: () =>
    import('../pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
}
```

or, if it is default export:

```ts
// router/app.routes.ts
{
  path: 'dashboard',
  loadComponent: () =>
    import('../pages/dashboard/dashboard.component'),
}
```

## Smart vs Presentational

|                | Smart (page/container) | Presentational             |
| -------------- | ---------------------- | -------------------------- |
| Location       | `pages/`               | `components/` or `shared/` |
| Injects stores | ✅                     | ❌                         |
| Accepts inputs | ❌ or few              | ✅                         |
| Emits outputs  | ❌ or few              | ✅                         |

## Accessibility

- Always use semantic HTML elements.
- Add `aria-*` attributes where applicable.
- Provide `alt` text for all images.
