import { useState } from 'react'
import Button from './components/button/Button';
import Link from './components/link/Link';
import { RadioGroup } from './components/radio/RadioGroup';

import {
  CheckBoxGroup
} from './components/checkbox/CheckboxGroup';


function App() {
  const [checkedValues, setCheckedValues] = useState<string[]>(['a']);
  const [radioValue, setRadioValue] = useState<string>('1');


  return (
    <>
      <div className="flex gap-4 p-8 flex-wrap">
        <Button>默认按钮</Button>

      <Button type="danger">
        删除
      </Button>

      <Button type="warning">
        警告
      </Button>

      <Button type="text">
        查看详情
      </Button>

      <Button
        width={180}
        height={50}
      >
        自定义尺寸
      </Button>

      <Button
        circle
        width={60}
        height={60}
      >
        +
      </Button>

      <Button
        type="text"
        dashed
      >
        新增
      </Button>

      <Button disabled>
        禁用状态
      </Button>

      <Button loading>
        加载中
      </Button>



       <Link href="https://www.baidu.com">
        默认链接
      </Link>

      <Link type="primary">
        Primary
      </Link>

      <Link type="success">
        Success
      </Link>

      <Link type="info">
        Info
      </Link>

      <Link type="warning">
        Warning
      </Link>

      <Link type="danger">
        Danger
      </Link>

      <Link
        icon="icon-home"
        type="primary"
      >
        首页
      </Link>

      <Link
        icon="icon-user"
        href="https://github.com"
      >
        用户中心
      </Link>

      <Link disabled>
        禁用链接
      </Link>

      <Link underline={true}>
        下划线
      </Link>

 <h3>CheckboxGroup 示例</h3>
      <CheckBoxGroup
        value={checkedValues}
        onChange={setCheckedValues}
        options={[
          { label: '选项A', value: 'a' },
          { label: '选项B', value: 'b' },
          { label: '选项C', value: 'c', disabled: true }
        ]}
      />
      <p>选中：{checkedValues.join(',')}</p>

      <h3>RadioGroup 示例</h3>
      <RadioGroup
        value={radioValue}
        onChange={setRadioValue}
        optionType="button"
        size="default"
        buttonStyle="solid"
        options={[
          { label: '一级', value: '1' },
          { label: '二级', value: '2' },
          { label: '三级', value: '3' }
        ]}
      />
      <p>选中：{radioValue}</p>


 {/* <RadioGroup
        name="gender"
        value={gender}
        onChange={setGender}
        options={[
          { label: '男', value: 'male' },
          { label: '女', value: 'female' },
          { label: '未知', value: 'unknown', disabled: true }
        ]}
      />

      <p>当前选中：{gender}</p>

      <hr />

      <h3>2️⃣ Button 风格 Radio</h3>

      <RadioGroup
        name="fruit"
        value={fruit}
        onChange={setFruit}
        optionType="button"
        size="small"
        buttonStyle="outline"
        options={[
          { label: '苹果', value: 'apple' },
          { label: '香蕉', value: 'banana' },
          { label: '橘子', value: 'orange' }
        ]}
      />

      <p>当前选中：{fruit}</p>

      <hr />

      <h3>3️⃣ children 写法（推荐灵活方式）</h3>

      <RadioGroup
        name="level"
        value={level}
        onChange={setLevel}
        optionType="default"
      >
        <Radio value="1">初级</Radio>
        <Radio value="2">中级</Radio>
        <Radio value="3">高级</Radio>
      </RadioGroup>

      <p>当前选中：{level}</p>

      <hr />

      <h3>4️⃣ Button children 写法</h3>

      <RadioGroup
        name="level2"
        value={level}
        onChange={setLevel}
        optionType="button"
        size="default"
        buttonStyle="solid"
      >
        <RadioButton value="1">Level 1</RadioButton>
        <RadioButton value="2">Level 2</RadioButton>
        <RadioButton value="3">Level 3</RadioButton>
      </RadioGroup>

      <p>当前选中：{level}</p> */}


      {/* <Button>默认按钮</Button>

      <Button variant="secondary">
        Secondary
      </Button>

      <Button variant="danger">
        Danger
      </Button>

      <Button size="small">
        Small
      </Button>

      <Button size="large">
        Large
      </Button>

      <Button loading>
        提交
      </Button>

      <Button
        variant="primary"
        onClick={() => console.log("clicked")}
      >
        点击我
      </Button> */}
    </div>

    </>
  )
}

export default App
