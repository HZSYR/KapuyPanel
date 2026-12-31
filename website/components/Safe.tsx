'use client';
import { Component, type ReactNode } from 'react';
import { drop } from '@/lib/quality';

// Efek hiasan tidak boleh menjatuhkan halaman: kalau gagal di suatu perangkat, efeknya saja yang hilang.
export default class Safe extends Component<{ children: ReactNode }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError() { return { broken: true }; }
  componentDidCatch() { drop(); }
  render() { return this.state.broken ? null : this.props.children; }
}
