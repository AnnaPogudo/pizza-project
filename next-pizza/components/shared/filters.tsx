import React from "react";
import { CheckboxFiltersGroup, FilterCheckbox, RangeSlider, Title } from ".";
import { Input } from "../ui";

interface Props {
  className?: string;
}

export const Filters: React.FC<Props> = ({ className }) => {
  return (
    <div className={className}>
      <Title text="Фильтрация" size="sm" className="mb-5 font-bold" />
      <div className="flex flex-col gap-4">
        <FilterCheckbox text="Можно собрать" value="1"></FilterCheckbox>
        <FilterCheckbox text="Новинки" value="2"></FilterCheckbox>
      </div>

      <div className="mt-5 border-y border-y-neutral-200 py-6 pb-7">
        <p className="font-bold mb-3">Цена от и до</p>
<div className="flex gap-3 mb-5">
          <Input
            type="number"
            placeholder="0"
            min={0}
            max={1000}
            defaultValue = {0}
          />
          <Input
            type="number"
            min={100}
            max={1000}
            placeholder="1000"
          />
        </div>
            <RangeSlider
          min={0}
          max={1000}
          step={10}
          value={[0, 1000]}
        />
</div>
        <CheckboxFiltersGroup
              title="Ингредиенты"
              className="mt-5"
              limit={6}
              defaultItems={[
                  {
                      text: 'Сырный соус',
                      value: '1',
                  },
                                    {
                      text: 'Чесночный соус',
                      value: '2',
                  },
                  {
                      text: 'Терияки соус',
                      value: '3',
                  },
                                    {
                      text: 'Барбекю соус',
                      value: '4',
                  },

                                    {
                      text: 'Моцарела',
                      value: '5',
                  },
                                    {
                      text: 'Бекон',
                      value: '6',
                  },

              ]} items={[                         {
                      text: 'Сырный соус',
                      value: '1',
                  },
                                    {
                      text: 'Чесночный соус',
                      value: '2',
                  },
                  {
                      text: 'Терияки соус',
                      value: '3',
                  },
                                    {
                      text: 'Барбекю соус',
                      value: '4',
                  },
                                          {
                      text: 'Сырный соус',
                      value: '1',
                  },
                                    {
                      text: 'Чесночный соус',
                      value: '2',
                  },
                  {
                      text: 'Терияки соус',
                      value: '3',
                  },
                                    {
                      text: 'Барбекю соус',
                      value: '4',
                  },
                                          {
                      text: 'Сырный соус',
                      value: '1',
                  },
                                    {
                      text: 'Чесночный соус',
                      value: '2',
                  },
                  {
                      text: 'Терияки соус',
                      value: '3',
                  },
                                    {
                      text: 'Барбекю соус',
                      value: '4',
                  },
                                          {
                      text: 'Сырный соус',
                      value: '1',
                  },
                                    {
                      text: 'Чесночный соус',
                      value: '2',
                  },
                  {
                      text: 'Терияки соус',
                      value: '3',
                  },
                                    {
                      text: 'Барбекю соус',
                      value: '4',
                  },
                  
                  ]}      />
    </div>
  );
};
