'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export const SearchBar = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  // gets current path without query string
  const pathname = usePathname();
  const paramName = 'search';

  const handleSearch = (term: string) => {
    const params = new URLSearchParams(searchParams.toString()); // why the toString?
    if (term) {
      params.set(paramName, term);
    } else {
      params.delete(paramName);
    }
    // not .push to back button skips search states (free -> fre -> fr -> f)
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <input
      type={'text'}
      // defaultValue not value so that it stays uncontrolled
      defaultValue={searchParams.get(paramName) ?? ''}
      onChange={(e) => handleSearch(e.target.value)}
      placeholder={'Search entries...'}
      className={'search-input w-full'}
    />
  );
};
