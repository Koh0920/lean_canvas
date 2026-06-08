import Box  from "./Box"
import { Button } from "./ui/button"

const LeanCanvas = () => {
  return (
    <div>
        <div className="flex justify-center mt-3 mb-3">
		<label htmlFor="name">Product Title : </label>
		<input className="ml-3 mr-5" type="text" id="name" name="name" placeholder="Airbnb" />
        <Button>AIで生成</Button>
		</div>
        <div style={{background:"#f8f8f8"}}>
		<div className="flex h-auto w-fullscreen">
			<Box title="CP" description={"顧客の課題"}  placeHolder={"宿泊料金が高くて旅行に行きづらい"} width='20%'/>
			<div className="grid w-[20%]">
				<Box title="SL"  description={"ソリューション"}  placeHolder={"Webサービスによる民泊マッチングサービス"} width='full'/>
				<Box title="KR"  description={"主要指標"}  placeHolder={"・予約数・成約率"} width='full'/>
			</div>
			<Box title="UV"  description={"独自の価値"}  placeHolder={"民宿を利用した安価な宿泊の提供"} width='20%'/>
			<div className="grid w-[20%]">
				<Box title="UA"  description={"圧倒的優位性"}  placeHolder={"民宿を探せるサービスが競合に存在しなかった"} width='auto'/>
				<Box title="CH"   description={"チャネル"} placeHolder={"Webサイトや口コミ"} width='auto'/>
			</div>
			<Box title="CS"   description={"顧客セグメント"} placeHolder={"・1人旅が好き・宿泊施設にこだわりはない・旅行コストを抑えたい"} width='20%'/>
		</div>
		<div className="flex h-auto w-fullscreen">
			<Box title="CS"  description={"コスト構造"}  placeHolder={"・システム開発・サーバー運用費・人件費"} width='50%'/>
			<Box title="RS" description={"利益の流れ"}  placeHolder={"物件の持ち主と利用者からの手数料"} width='50%'/>
		</div>
        </div>
    </div>
    
  )
}

export default LeanCanvas
