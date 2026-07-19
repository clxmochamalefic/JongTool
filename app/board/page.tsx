'use client'

import Image from "next/image";

import React, { useEffect, useMemo } from "react";

const numberPieList = [...Array(9).keys()].map((i) => i+1);
type NumberPie = typeof numberPieList;

// 日本国外の場合は 1z => 東 / 2z => 南 / 3z => 西 / 4z => 北 / 5z => 白 / 6z => 發 / 7z => 中
const charPieList = [...Array(7).keys()].map((i) => i+1);
type CharPie = typeof charPieList;


// 麻雀牌物理名
const piePhysicalList: Record<string, NumberPie|CharPie> = {
  m: numberPieList,
  p: numberPieList,
  s: numberPieList,
  z: charPieList,
};

// 麻雀牌論理名
const pieLogicalList: Record<string, string[]> = {
  m: ["🀇", "🀈", "🀉", "🀊", "🀋", "🀌", "🀍", "🀎", "🀏",],
  p: ["🀙", "🀚", "🀛", "🀜", "🀝", "🀞", "🀟", "🀠", "🀡",],
  s: ["🀐", "🀑", "🀒", "🀓", "🀔", "🀕", "🀖", "🀗", "🀘",],
  z: ["🀀", "🀁", "🀂", "🀃", "🀆", "🀅", "🀄",],
};

const getPieList = () => {
  return Object.entries(piePhysicalList).map(([key, pieList]) => (
    <ul key="{key}" style={{display: 'flex', textAlign: 'center', gap: '0.3rem', listStyle: 'none'}}>{
      Object.entries(pieList).map(([i, pieNumber]) => (
        <li key="{key}_{i}" style={{width: '3.5rem'}}>
          <div style={{fontSize: '2.5rem'}}>{pieLogicalList[key][Number.parseInt(i)]}</div>
          <span>{pieNumber}{key}</span>
        </li>
      ))
    }</ul>
  ))
}

export default function Home() {
  const [inputValue, setInputValue] = React.useState<string>("");

  // 入力のonchangeイベントハンドラ
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target?.value ?? ""); // 入力された値で state を更新
  };

  useEffect(() => {
    const iv = String(inputValue).toLowerCase();

    console.dir('inputValue', iv);
    console.dir('inputValue.split()', iv.split(/[mpsz]/));
    console.dir('inputValue.split("m")', iv.split('m'));

    const poisitionList = {
      m:iv.indexOf('m'),
      p:iv.indexOf('p'),
      s:iv.indexOf('s'),
      z:iv.indexOf('z'),
    };
    console.dir('poisitionList', poisitionList);

    //const sortedArray = Object.entries(poisitionList).sort(([, a], [, b]) => a - b);
    const sortedArray = Object.entries(poisitionList).filter(x => x[1] > 0)?.sort(([, a], [, b]) => a - b);
    const sortedObj = Object.fromEntries(sortedArray);
    console.dir(sortedObj);
    //const poisitionList = {mPosition: 'm', pPosition: 'p', sPosition: 's', zPosition: 'z'};
    //
    sortedArray.forEach(([pieCategory, splitPosition], key) => {
      console.log('pieCategory:', pieCategory);
      console.log('splitPosition:', splitPosition);
      console.log('key:', key);
      const makeThresholdArray = sortedArray.filter(([_, sp]) => sp < splitPosition)?.map(([_,sp]) => sp);
      const beforePosition = makeThresholdArray.length < 1 ? 0 : makeThresholdArray.reduce((sp) => Math.max(sp)) ?? 0;
      console.log('beforePosition:', beforePosition);
      // 牌一覧の切り取り + m/p/s/zの除去 + 前後の空白除去
      const slicedPieListStr = inputValue.substring(beforePosition, splitPosition).replace(/[mspz]/, '').trim();
      console.log('inputValue.substring(): ', slicedPieListStr);

      //
      for (const p of [...slicedPieListStr]) {
        console.log('pie: ', pieLogicalList[pieCategory][Number.parseInt(p)-1])
      }
    });

    Object.entries(sortedObj).forEach(([category, position], key, arr) => {
      console.log('value[category]:', category);
      console.log('value[position]:', position);
      console.log('key:', key+1);
      console.log('pieLogicalList[key]',pieLogicalList[key+1]);
      console.dir('arr: ', arr);
    });
  }, [inputValue]);



  const inputPieListMemo = useMemo(() => {
    const iv = String(inputValue).toLowerCase();
    const poisitionList = {
      m:iv.indexOf('m'),
      p:iv.indexOf('p'),
      s:iv.indexOf('s'),
      z:iv.indexOf('z'),
    };
    console.dir('poisitionList', poisitionList);

    const sortedArray = Object.entries(poisitionList).filter(x => x[1] > 0)?.sort(([, a], [, b]) => a - b);
    return sortedArray.map(([pieCategory, splitPosition], key) => {
      // 現在の牌カテゴリーの前にある牌カテゴリーの位置を取得
      const makeThresholdArray = sortedArray.filter(([_, sp]) => sp < splitPosition)?.map(([_,sp]) => sp);
      const beforePosition = makeThresholdArray.length < 1 ? 0 : makeThresholdArray.reduce((sp) => Math.max(sp)) ?? 0;

      // 牌一覧の切り取り + m/p/s/zの除去 + 前後の空白除去
      const slicedPieListStr = inputValue.substring(beforePosition, splitPosition).replace(/[mspz]/, '').trim();
      console.log('inputValue.substring(): ', slicedPieListStr);

      const pieList:string[] = [];
      for (const p of [...slicedPieListStr]) {
        pieList.push(pieLogicalList[pieCategory][Number.parseInt(p)-1]);
      }
      return pieList.join('');
    })
  }, [inputValue]);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            THE BOARD - Mahjong Tool
          </h1>
          <div style={{display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'center'}}>
              {getPieList()}
          </div>
          <div style={{fontSize: '4rem', height: '4rem'}}>
            {inputPieListMemo}
          </div>
          <div style={{padding: '0.2rem', border: '1px solid #ccc', borderRadius: '0.3rem'}}>
            <input type="text" placeholder="e.g. 123m123p123789s11z" onChange={onChange} />
          </div>
        </div>
      </main>
    </div>
  );
}
