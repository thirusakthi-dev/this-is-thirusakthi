"use client";

import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  /** Rendered if the WebGL scene throws (shader compile, chunk load, etc.). */
  fallback: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * Catches render/runtime errors from a WebGL scene (shader-compile failure,
 * a failed dynamic chunk load, etc.) and shows a graceful static fallback
 * instead of blanking the section or tripping the Next error overlay.
 *
 * Note: WebGL *context-loss* is an event, not a thrown error, so it can't be
 * caught here — the scene wrappers handle that separately (see *Lazy.tsx).
 */
export class WebGLErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[WebGL] scene failed — showing static fallback.", error);
    }
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export default WebGLErrorBoundary;
