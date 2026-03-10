# Sauce Library

The SECRET SAUCE for consistent UIs across all of Flavortown! Every button, every card, every component.

Sauce Library is the shared React component library that ensures visual consistency across the Flavor Portal, Burger Builder, and any future frontends. It's the design system in code — opinionated, accessible, and looking good enough to eat.

## Components

- **Button** — Primary, secondary, and danger variants with disabled states
- **Card** — Content containers with optional elevation

## Usage

```tsx
import { Button, Card } from '@flavortown/sauce-library';

<Card title="Today's Special">
  <p>Trash Can Nachos - $14.99</p>
  <Button label="Add to Order" onClick={handleAdd} />
</Card>
```

## Philosophy

We believe in a small, focused component library. Each component is thoroughly tested, accessible by default, and styled to match Flavortown's visual identity. We add components when there's a clear, repeated need — not speculatively.
