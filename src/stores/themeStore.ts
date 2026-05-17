import { makeAutoObservable } from 'mobx';

class ThemeStore {
  isDark = localStorage.getItem('ft_dark') !== 'false';
  toggleTheme = () => {
    this.isDark = !this.isDark;
    localStorage.setItem('ft_dark', String(this.isDark));
  };
  constructor() {
    makeAutoObservable(this);
  }
}

export const themeStore = new ThemeStore();
