import { LiaStarSolid } from "react-icons/lia";
import { FaRegHeart } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { Slider } from "./slider";
//import { products } from "../../assets/data/products";

import blader from "../../../public/images/banners/blader.png";

import blader2 from '../../../public/images/pngs_cards/liquidificador01_1.png';
import toster3 from '../../../public/images/pngs_cards/torradeira03_1.png';
import toster4 from '../../../public/images/pngs_cards/torradeira04_1.png';
import toster5 from '../../../public/images/pngs_cards/torradeira05_1.png';
import batedeira1 from '../../../public/images/pngs_cards/batedeira1.png';
import batedeira2 from '../../../public/images/pngs_cards/batedeira2.png';

/*
  const CardContent = [
    {
      img: toster3,
      title: "Torradeira Arno Soleil, Com 7 Níveis de Tostagem e Bandeja Removível, Marfim, STOA, 220V",
      price:  26599,
      descont: 20,
      stars: 5,
      avaliations: 214
  },
  {
      img: toster4,
      title: "",
      price:  22,
      descont: 20,
      stars: 5,
      avaliations: 230
  },
  {
      img: toster5,
      title: "",
      price:  22,
      descont: 20,
      stars: 5,
      avaliations: 230
  }
]

*/


export function CardSlides() {
  return (
    <>
      <section className="mt-12">
        <p className="w-full max-w-6xl mx-auto px-4 text-3xl text-red-800 font-bold mb-4">
          Produtos com descontos
        </p>

        <Slider>
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-64">
            {/* Container da imagem */}
            <div className="relative h-56 bg-gray-100 flex justify-center items-center group">
              <img
                src={blader2}
                alt="Liquidificador 1400 Full Oster Preto"
                className="cursor-pointer h-40 object-contain transition-transform duration-300 group-hover:scale-110"
              />

              {/* Etiqueta de desconto */}
              <div className="absolute top-3 left-3">
                <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
                  -40%
                </span>
              </div>

              {/* Ações rápidas */}
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                <button
                  className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                  aria-label="Adicionar aos favoritos"
                >
                  <FaRegHeart className="text-sm" />
                </button>
                <button
                  className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                  aria-label="Visualizar produto"
                >
                  <FaEye className="text-sm" />
                </button>
              </div>

              {/* COLO */}
            </div>

            {/* Informações do produto */}
            <div className="p-4 space-y-3">
              <h3 className="font-medium text-gray-800 line-clamp-2 h-12">
                Liquidificador 1400 Full Oster Preto
              </h3>

              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-red-500">$80</span>
                <span className="text-gray-400 line-through">$120</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                </div>
                <span className="text-gray-500 text-sm">(88 avaliações)</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-64">
            {/* Container da imagem */}
            <div className="relative h-56 bg-gray-100 flex justify-center items-center group">
              <img
                src={toster3}
                alt="Liquidificador 1400 Full Oster Preto"
                className="cursor-pointer h-40 object-contain transition-transform duration-300 group-hover:scale-110"
              />

              {/* Etiqueta de desconto */}
              <div className="absolute top-3 left-3">
                <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
                  -40%
                </span>
              </div>

              {/* Ações rápidas */}
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                <button
                  className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                  aria-label="Adicionar aos favoritos"
                >
                  <FaRegHeart className="text-sm" />
                </button>
                <button
                  className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                  aria-label="Visualizar produto"
                >
                  <FaEye className="text-sm" />
                </button>
              </div>

              {/* COLO */}
            </div>

            {/* Informações do produto */}
            <div className="p-4 space-y-3">
              <h3 className="font-medium text-gray-800 line-clamp-2 h-12">
                Liquidificador 1400 Full Oster Preto
              </h3>

              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-red-500">$80</span>
                <span className="text-gray-400 line-through">$120</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                </div>
                <span className="text-gray-500 text-sm">(88 avaliações)</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-64">
            {/* Container da imagem */}
            <div className="relative h-56 bg-gray-100 flex justify-center items-center group">
              <img
                src={toster4}
                alt="Liquidificador 1400 Full Oster Preto"
                className="cursor-pointer h-40 object-contain transition-transform duration-300 group-hover:scale-110"
              />

              {/* Etiqueta de desconto */}
              <div className="absolute top-3 left-3">
                <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
                  -40%
                </span>
              </div>

              {/* Ações rápidas */}
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                <button
                  className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                  aria-label="Adicionar aos favoritos"
                >
                  <FaRegHeart className="text-sm" />
                </button>
                <button
                  className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                  aria-label="Visualizar produto"
                >
                  <FaEye className="text-sm" />
                </button>
              </div>

              {/* COLO */}
            </div>

            {/* Informações do produto */}
            <div className="p-4 space-y-3">
              <h3 className="font-medium text-gray-800 line-clamp-2 h-12">
                Liquidificador 1400 Full Oster Preto
              </h3>

              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-red-500">$80</span>
                <span className="text-gray-400 line-through">$120</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                </div>
                <span className="text-gray-500 text-sm">(88 avaliações)</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-64">
            {/* Container da imagem */}
            <div className="relative h-56 bg-gray-100 flex justify-center items-center group">
              <img
                src={toster5}
                alt="Liquidificador 1400 Full Oster Preto"
                className="cursor-pointer h-40 object-contain transition-transform duration-300 group-hover:scale-110"
              />

              {/* Etiqueta de desconto */}
              <div className="absolute top-3 left-3">
                <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
                  -40%
                </span>
              </div>

              {/* Ações rápidas */}
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                <button
                  className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                  aria-label="Adicionar aos favoritos"
                >
                  <FaRegHeart className="text-sm" />
                </button>
                <button
                  className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                  aria-label="Visualizar produto"
                >
                  <FaEye className="text-sm" />
                </button>
              </div>

              {/* COLO */}
            </div>

            {/* Informações do produto */}
            <div className="p-4 space-y-3">
              <h3 className="font-medium text-gray-800 line-clamp-2 h-12">
                Liquidificador 1400 Full Oster Preto
              </h3>

              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-red-500">$80</span>
                <span className="text-gray-400 line-through">$120</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                </div>
                <span className="text-gray-500 text-sm">(88 avaliações)</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-64">
            {/* Container da imagem */}
            <div className="relative h-56 bg-gray-100 flex justify-center items-center group">
              <img
                src={batedeira1}
                alt="Liquidificador 1400 Full Oster Preto"
                className="cursor-pointer h-40 object-contain transition-transform duration-300 group-hover:scale-110"
              />

              {/* Etiqueta de desconto */}
              <div className="absolute top-3 left-3">
                <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
                  -40%
                </span>
              </div>

              {/* Ações rápidas */}
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                <button
                  className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                  aria-label="Adicionar aos favoritos"
                >
                  <FaRegHeart className="text-sm" />
                </button>
                <button
                  className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                  aria-label="Visualizar produto"
                >
                  <FaEye className="text-sm" />
                </button>
              </div>

              {/* COLO */}
            </div>

            {/* Informações do produto */}
            <div className="p-4 space-y-3">
              <h3 className="font-medium text-gray-800 line-clamp-2 h-12">
                Liquidificador 1400 Full Oster Preto
              </h3>

              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-red-500">$80</span>
                <span className="text-gray-400 line-through">$120</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                </div>
                <span className="text-gray-500 text-sm">(88 avaliações)</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-64">
            {/* Container da imagem */}
            <div className="relative h-56 bg-gray-100 flex justify-center items-center group">
              <img
                src={batedeira2}
                alt="Liquidificador 1400 Full Oster Preto"
                className="cursor-pointer h-40 object-contain transition-transform duration-300 group-hover:scale-110"
              />

              {/* Etiqueta de desconto */}
              <div className="absolute top-3 left-3">
                <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
                  -40%
                </span>
              </div>

              {/* Ações rápidas */}
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                <button
                  className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                  aria-label="Adicionar aos favoritos"
                >
                  <FaRegHeart className="text-sm" />
                </button>
                <button
                  className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                  aria-label="Visualizar produto"
                >
                  <FaEye className="text-sm" />
                </button>
              </div>

              {/* COLO */}
            </div>

            {/* Informações do produto */}
            <div className="p-4 space-y-3">
              <h3 className="font-medium text-gray-800 line-clamp-2 h-12">
                Liquidificador 1400 Full Oster Preto
              </h3>

              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-red-500">$80</span>
                <span className="text-gray-400 line-through">$120</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                  <LiaStarSolid />
                </div>
                <span className="text-gray-500 text-sm">(88 avaliações)</span>
              </div>
            </div>
          </div>
        </Slider>
      </section>

      <section className="mt-12">
        <p className="w-full max-w-6xl mx-auto px-4 text-3xl text-red-800 font-bold mb-4">
          Mais bem avaliados
        </p>

        <div>
          <Slider>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-64">
              {/* Container da imagem */}
              <div className="relative h-56 bg-gray-100 flex justify-center items-center group">
                <img
                  src={blader}
                  alt="Liquidificador 1400 Full Oster Preto"
                  className="h-40 object-contain transition-transform duration-300 group-hover:scale-110"
                />

                {/* Etiqueta de desconto */}
                <div className="absolute top-3 left-3">
                  <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
                    -40%
                  </span>
                </div>

                {/* Ações rápidas */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <button
                    className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                    aria-label="Adicionar aos favoritos"
                  >
                    <FaRegHeart className="text-sm" />
                  </button>
                  <button
                    className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                    aria-label="Visualizar produto"
                  >
                    <FaEye className="text-sm" />
                  </button>
                </div>

                {/* COLO */}
              </div>

              {/* Informações do produto */}
              <div className="p-4 space-y-3">
                <h3 className="font-medium text-gray-800 line-clamp-2 h-12">
                  Liquidificador 1400 Full Oster Preto
                </h3>

                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-red-500">$80</span>
                  <span className="text-gray-400 line-through">$120</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                  </div>
                  <span className="text-gray-500 text-sm">(88 avaliações)</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-64">
              {/* Container da imagem */}
              <div className="relative h-56 bg-gray-100 flex justify-center items-center group">
                <img
                  src={blader}
                  alt="Liquidificador 1400 Full Oster Preto"
                  className="h-40 object-contain transition-transform duration-300 group-hover:scale-110"
                />

                {/* Etiqueta de desconto */}
                <div className="absolute top-3 left-3">
                  <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
                    -40%
                  </span>
                </div>

                {/* Ações rápidas */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <button
                    className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                    aria-label="Adicionar aos favoritos"
                  >
                    <FaRegHeart className="text-sm" />
                  </button>
                  <button
                    className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                    aria-label="Visualizar produto"
                  >
                    <FaEye className="text-sm" />
                  </button>
                </div>

                {/* COLO */}
              </div>

              {/* Informações do produto */}
              <div className="p-4 space-y-3">
                <h3 className="font-medium text-gray-800 line-clamp-2 h-12">
                  Liquidificador 1400 Full Oster Preto
                </h3>

                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-red-500">$80</span>
                  <span className="text-gray-400 line-through">$120</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                  </div>
                  <span className="text-gray-500 text-sm">(88 avaliações)</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-64">
              {/* Container da imagem */}
              <div className="relative h-56 bg-gray-100 flex justify-center items-center group">
                <img
                  src={blader}
                  alt="Liquidificador 1400 Full Oster Preto"
                  className="h-40 object-contain transition-transform duration-300 group-hover:scale-110"
                />

                {/* Etiqueta de desconto */}
                <div className="absolute top-3 left-3">
                  <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
                    -40%
                  </span>
                </div>

                {/* Ações rápidas */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <button
                    className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                    aria-label="Adicionar aos favoritos"
                  >
                    <FaRegHeart className="text-sm" />
                  </button>
                  <button
                    className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                    aria-label="Visualizar produto"
                  >
                    <FaEye className="text-sm" />
                  </button>
                </div>

                {/* COLO */}
              </div>

              {/* Informações do produto */}
              <div className="p-4 space-y-3">
                <h3 className="font-medium text-gray-800 line-clamp-2 h-12">
                  Liquidificador 1400 Full Oster Preto
                </h3>

                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-red-500">$80</span>
                  <span className="text-gray-400 line-through">$120</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                  </div>
                  <span className="text-gray-500 text-sm">(88 avaliações)</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-64">
              {/* Container da imagem */}
              <div className="relative h-56 bg-gray-100 flex justify-center items-center group">
                <img
                  src={blader}
                  alt="Liquidificador 1400 Full Oster Preto"
                  className="h-40 object-contain transition-transform duration-300 group-hover:scale-110"
                />

                {/* Etiqueta de desconto */}
                <div className="absolute top-3 left-3">
                  <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
                    -40%
                  </span>
                </div>

                {/* Ações rápidas */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <button
                    className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                    aria-label="Adicionar aos favoritos"
                  >
                    <FaRegHeart className="text-sm" />
                  </button>
                  <button
                    className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                    aria-label="Visualizar produto"
                  >
                    <FaEye className="text-sm" />
                  </button>
                </div>

                {/* COLO */}
              </div>

              {/* Informações do produto */}
              <div className="p-4 space-y-3">
                <h3 className="font-medium text-gray-800 line-clamp-2 h-12">
                  Liquidificador 1400 Full Oster Preto
                </h3>

                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-red-500">$80</span>
                  <span className="text-gray-400 line-through">$120</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                  </div>
                  <span className="text-gray-500 text-sm">(88 avaliações)</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-64">
              {/* Container da imagem */}
              <div className="relative h-56 bg-gray-100 flex justify-center items-center group">
                <img
                  src={blader}
                  alt="Liquidificador 1400 Full Oster Preto"
                  className="h-40 object-contain transition-transform duration-300 group-hover:scale-110"
                />

                {/* Etiqueta de desconto */}
                <div className="absolute top-3 left-3">
                  <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
                    -40%
                  </span>
                </div>

                {/* Ações rápidas */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <button
                    className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                    aria-label="Adicionar aos favoritos"
                  >
                    <FaRegHeart className="text-sm" />
                  </button>
                  <button
                    className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                    aria-label="Visualizar produto"
                  >
                    <FaEye className="text-sm" />
                  </button>
                </div>

                {/* COLO */}
              </div>

              {/* Informações do produto */}
              <div className="p-4 space-y-3">
                <h3 className="font-medium text-gray-800 line-clamp-2 h-12">
                  Liquidificador 1400 Full Oster Preto
                </h3>

                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-red-500">$80</span>
                  <span className="text-gray-400 line-through">$120</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                  </div>
                  <span className="text-gray-500 text-sm">(88 avaliações)</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-64">
              {/* Container da imagem */}
              <div className="relative h-56 bg-gray-100 flex justify-center items-center group">
                <img
                  src={blader}
                  alt="Liquidificador 1400 Full Oster Preto"
                  className="h-40 object-contain transition-transform duration-300 group-hover:scale-110"
                />

                {/* Etiqueta de desconto */}
                <div className="absolute top-3 left-3">
                  <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
                    -40%
                  </span>
                </div>

                {/* Ações rápidas */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <button
                    className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-red-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                    aria-label="Adicionar aos favoritos"
                  >
                    <FaRegHeart className="text-sm" />
                  </button>
                  <button
                    className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white 
                   duration-200 flex justify-center items-center transition-colors"
                    aria-label="Visualizar produto"
                  >
                    <FaEye className="text-sm" />
                  </button>
                </div>

                {/* COLO */}
              </div>

              {/* Informações do produto */}
              <div className="p-4 space-y-3">
                <h3 className="font-medium text-gray-800 line-clamp-2 h-12">
                  Liquidificador 1400 Full Oster Preto
                </h3>

                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-red-500">$80</span>
                  <span className="text-gray-400 line-through">$120</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                    <LiaStarSolid />
                  </div>
                  <span className="text-gray-500 text-sm">(88 avaliações)</span>
                </div>
              </div>
            </div>
          </Slider>
        </div>
      </section>
    </>
  );
}
